console.log("✅ LOADED AUTH FILE:", __filename);

const express = require("express");
const router = express.Router();

// Browser-friendly test route
router.get("/test", (req, res) => {
  res.send("Auth route works ✅");
});

// Demo login (lab)
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin123") {
    return res.json({ token: "demo-token-123" });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

// Logout
router.post("/logout", (req, res) => {
  return res.json({ message: "Logged out" });
});

module.exports = router;
