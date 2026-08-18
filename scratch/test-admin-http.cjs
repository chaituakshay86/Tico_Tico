require("dotenv").config();
const http = require("http");
const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET || "tico-luxury-costa-rica-secret-jwt-key-2026";
const adminToken = jwt.sign(
  { userId: "test-admin-id", email: "admin@ticotico.com", role: "ADMIN" },
  secret,
  { expiresIn: "1h" }
);

function testEndpoint(path, token) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 3000,
      path,
      method: "GET",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    };

    const req = http.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        try {
          const json = JSON.parse(body);
          resolve({ status: res.statusCode, data: json });
        } catch (e) {
          resolve({ status: res.statusCode, body });
        }
      });
    });

    req.on("error", (err) => reject(err));
    req.end();
  });
}

async function run() {
  console.log("--- Testing GET /api/admin/bookings (Authenticated ADMIN) ---");
  const bookingsRes = await testEndpoint("/api/admin/bookings", adminToken);
  console.log("Status:", bookingsRes.status, "Data:", JSON.stringify(bookingsRes.data, null, 2));
}

run();
