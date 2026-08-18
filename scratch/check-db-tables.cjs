require("dotenv").config();
const { Pool } = require("pg");
const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

async function auditDatabase() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  try {
    const res = await pool.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name;"
    );
    const tables = res.rows.map((r) => r.table_name);
    console.log("CONNECTED DATABASE TABLES:", tables);

    for (const table of tables) {
      const countRes = await pool.query(`SELECT COUNT(*) FROM "${table}";`);
      console.log(`Table: ${table} | Row Count: ${countRes.rows[0].count}`);
    }
  } catch (err) {
    console.error("Database query error:", err.message);
  } finally {
    await pool.end();
  }
}

auditDatabase();
