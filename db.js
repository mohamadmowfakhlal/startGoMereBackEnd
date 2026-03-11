const mysql = require("mysql2");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "maoa1987",
    database: "rideshare"
});

module.exports = db;
