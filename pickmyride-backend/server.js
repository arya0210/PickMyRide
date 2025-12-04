const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("PickMyRide Backend is running!");
});

// Route to get deep links
app.post("/getDeepLinks", (req, res) => {
  const { pickup, drop, vehicle } = req.body;

  if (!pickup || !drop || !vehicle) {
    return res.status(400).json({ error: "Please provide pickup, drop, and vehicle" });
  }

  // Generate deep links
  const rapidoLink = `https://rapido.com/book?from=${encodeURIComponent(pickup)}&to=${encodeURIComponent(drop)}&vehicle=${vehicle}`;
  const uberLink = `https://m.uber.com/ul/?action=setPickup&pickup=${encodeURIComponent(pickup)}&dropoff=${encodeURIComponent(drop)}&vehicle=${vehicle}`;
  const olaLink = `https://www.olacabs.com/?pickup=${encodeURIComponent(pickup)}&drop=${encodeURIComponent(drop)}&vehicle=${vehicle}`;

  res.json({
    rapido: rapidoLink,
    uber: uberLink,
    ola: olaLink
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
