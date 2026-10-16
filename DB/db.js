const mysql = require("mysql2/promise");

async function connectDB() {  
    const db = await mysql.createConnection({  
        host: "localhost",  
        user: "ssd26", 
        password: "ssd26", 
        database: "express_db"  
    });  

    console.log("Connected to MySQL database");  
    return db;  
}  

module.exports = connectDB;  