const { Pool } = require("pg");
const fs = require("fs");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "cricket",
  password: "1234",
  port: 5433,
});

// Read SQL file
const schema = fs.readFileSync("schema.sql", "utf8");

async function initDB() {
  try {
    await pool.query(schema);
    console.log("Database tables created successfully!");
  } catch (err) {
    console.error("Error creating tables:", err.message);
  } finally {
    await pool.end();
  }
}

initDB();
