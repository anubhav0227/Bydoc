const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "sql003",
    database: "narayana_hospital"
});

db.connect((err) => {
    if (err) {
        console.log("Not connected", err);
    } else {
        console.log("Connected to MySQL database");
    }
});

module.exports = db;
