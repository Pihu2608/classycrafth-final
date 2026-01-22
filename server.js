require("dotenv").config();
const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");

/* =========================
   🔌 CONNECT DATABASE
========================= */
connectDB();

/* =========================
   🚀 START SERVER
========================= */
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log("====================================");
  console.log(`🚀 ClassyCrafth Server running on port ${PORT}`);
  console.log("====================================");
});
