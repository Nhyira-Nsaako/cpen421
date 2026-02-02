require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");


console.log("AUTH ROUTES LOADED ✅"); // 🔍 debug line

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("IMS Backend is running ✅");
});

const PORT = process.env.PORT || 5000;

// Connect database
connectDB();

// Mount routes
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);



// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
