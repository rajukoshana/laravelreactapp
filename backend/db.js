// db.js

const mysql = require("mysql2");

// Create a connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "nodeexp",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Promise wrapper
const db = pool.promise();

module.exports = db;
