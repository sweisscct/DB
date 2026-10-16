const crypto = require("crypto");
const { promisify } = require("util");
const connectDB = require("./db");

const scrypt = promisify(crypto.scrypt);

// N:2**17 ~ 131 MB ram
cosnt CURRENT_PARAMS = {N: 2**17, r: 8, p: 1};
const SALT_BYTES = 16;
const KEY_LENGTH = 64;
const DUMMY_SALT = crypto.randomBytes(SALT_BYTES).toString("hex");
// security: make sure users cannot waste our resoures
const MAX_PASSWORD_LENGTH = 128; 

// store params with the hashes in case we update and we need to tell 
// how each hash was made
function encodeParams({N, r, p}) {
    return `${N}:${r}:${p}`
}

function decodeParams(str) {
    const [N, r, p] = str.split(":").map(Number);
    return {N, r, p};
}

async function hashPassword(password, salt, params = CURRENT_PARAMS) {
    const maxmem = 2*128*params.N*params.r*params.p; // max memory
    const key = await scrypt(password, salt, KEY_LENGTH, { ...params, maxmem });
    return key.toString("hex");
}

async function createUser(username, password, params = CURRENT_PARAMS) {
    if (typeof(password) !== "string" | |password.length > MAX_PASSWORD_LENGTH) {
        throw new Error("Invalid password length");  
    }
    
    const salt = crypto.randomBytes(SALT_BYTES).toString("hex");
    const passwordHash = await hashPassword(password, salt, params);

    const db = await connectDB();
    try {
        const sql = "INSERT INTO users (username, password_hash, salt, hash_params) VALUES (?, ?, ?, ?);";
        const [result] = await db.execute(sql, [username, passwordHash, salt, encodeParams(params)]);
        return { id: result.insertId, username };
    } finally {
        await db.end();
    }
}

async verifyUser(username, password, params = CURRENT_PARAMS) {
    if (typeof(password) !== "string" | |password.length > MAX_PASSWORD_LENGTH) {
        return null 
    }

    const db = await connectDB();

    try {
        const [rows] = await db.execute(
            "SELECT id, username, password_hash, salt, hash_params FROM users WHERE username = ?;",
            [username] // this is NEVER treated as actual SQL code
        );

        if (rows.length === 0) {
            // avoid timing attack by always hashing something
            await hashPassword(password, DUMMY_SALT);
            return null;
        }

        const user = rows[0];
        const params = decodeParams(user.hash_params);
        const attemptHash = Buffer.from(await hashPassword(password, user.salt, params), "hex");
        const storedHash = Buffer.from(user.password_hash, "hex");

        // avoid timing attack by always taking the same time to compare
        if (attemptHash.length !== storedHash.length || !crypto.timingSafeEqual(attemptHash, storedHash)) {
            return null;
        }

        return { id: user.id, username: user.username };
    } finally {
        await db.end();
    }
}

