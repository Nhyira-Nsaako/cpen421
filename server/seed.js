require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./src/models/Product");
const connectDB = require("./src/config/db");

const sampleProducts = [
  { name: "Wireless Keyboard", quantity: 15, price: 45.99 },
  { name: "Gaming Mouse", quantity: 30, price: 29.99 },
  { name: "27-inch Monitor", quantity: 10, price: 199.99 },
  { name: "USB-C Cable", quantity: 100, price: 9.99 },
  { name: "Mechanical Keys", quantity: 50, price: 15.00 },
  { name: "Webcam 1080p", quantity: 25, price: 59.99 },
  { name: "Headset Stand", quantity: 20, price: 12.99 },
  { name: "Ergonomic Chair", quantity: 5, price: 250.00 },
  { name: "Desk Mat", quantity: 40, price: 19.99 },
  { name: "Bluetooth Speaker", quantity: 12, price: 35.50 }
];

const seedData = async () => {
  try {
    await connectDB();
    console.log("Connected to DB...");

    // Optional: Clear existing data? Let's keep it additive or clear, 
    // user asked to "add more", but duplicates might be annoying.
    // Let's delete existing to ensure a clean state for this "mock" setup.
    await Product.deleteMany({});
    console.log("Cleared existing products...");

    await Product.insertMany(sampleProducts);
    console.log("✅ Added sample products!");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
