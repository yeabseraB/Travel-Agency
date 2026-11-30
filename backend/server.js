const http = require ("http");
const { connectDB, getDB } = require("./db");

const PORT = process.env.PORT || 5000;

const server = http.createServer(async (req, res) => {

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }
if (req.method === "POST" && req.url === "/api/bookings") {
    let body = "";

req.on("data", chunk => {
      body += chunk.toString();
    });

req.on("end", async() => {
      try {
        const booking = JSON.parse(body);

console.log("📩 New Booking Received:");
console.log(booking);

    
if (!booking.name || !booking.email || !booking.destination || !booking.date) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: false, message: "Missing required fields" }));
          return;
        }

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
          success: true,
          message: "Booking saved successfully"
        }));

      } catch (error) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, message: "Invalid JSON" }));
      }
    });

    return;
  }

  // save booking to mongoDB
  const db = getDB();
  await db.collection("bookings").insertOne(booking);


  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
});
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log("Server running on port ${PORT}");
  });
});
