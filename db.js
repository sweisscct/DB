const mysql = require("mysql2/promise");

async function connectDB() {  
    const db = await mysql.createConnection({  
        host: process.env("HOST"),  
        user: process.env("USER"), 
        password: process.env("PASSWORD"), 
        database: "express_db"  
    });  

    console.log("Connected to MySQL database");  
    return db;  
}  

module.exports = connectDB;  