// ===== db.js =====
// Connects to the PostgreSQL database. Every route file uses this "pool" to run queries.

const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  port: 5432,
  user: "postgres",
  // Put YOUR PostgreSQL password here (or set the DB_PASSWORD environment variable).
  password: process.env.DB_PASSWORD || "postgres",
  database: "dawlance"
});

module.exports = pool;
