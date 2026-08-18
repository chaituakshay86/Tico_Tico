require("dotenv").config();
const { Pool } = require("pg");
const jwt = require("jsonwebtoken");
const http = require("http");

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

async function testWithRealUser() {
  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  try {
    const res = await pool.query("SELECT id, email, role FROM users LIMIT 1;");
    if (res.rows.length === 0) {
      console.log("No users found in database.");
      return;
    }
    const realUser = res.rows[0];
    console.log("Real DB User:", realUser);

    const secret = process.env.JWT_SECRET || "tico-luxury-costa-rica-secret-jwt-key-2026";
    const token = jwt.sign(
      { userId: realUser.id, email: realUser.email, role: realUser.role },
      secret,
      { expiresIn: "1h" }
    );

    // Call GET /api/admin/bookings with real user token
    const options = {
      hostname: "localhost",
      port: 3000,
      path: "/api/admin/bookings",
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    };

    const req = http.request(options, (apiRes) => {
      let body = "";
      apiRes.on("data", (chunk) => (body += chunk));
      apiRes.on("end", () => {
        console.log("API Status:", apiRes.statusCode);
        console.log("API Response:", body);
      });
    });

    req.end();
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await pool.end();
  }
}

testWithRealUser();
