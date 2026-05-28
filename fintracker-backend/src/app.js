const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const userRoutes = require("./routes/userRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();

// --- 1. MIDDLEWARES ---
app.use(helmet()); // Güvenlik başlıkları
app.use(cors()); // Çapraz köken isteklerine izin ver
app.use(express.json()); // Gelen JSON verilerini okuyabilmek için (Body Parser)
app.use(morgan("dev")); // İstekleri logla (Örn: GET /api/users 200)

// --- 2. ROUTES  ---
/*app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "FinTracker API tıkır tıkır çalışıyor!",
  });
});*/

app.use("/api/users", userRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/transactions", transactionRoutes);

// --- 3. GLOBAL ERROR HANDLER ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: "error",
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[SERVER] FinTracker API ${PORT} portunda ayağa kalktı.`);
});
