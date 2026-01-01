// routes/add.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const db = require("../connection"); 

// Multer configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./images"); 
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

//post to add car
router.post("/cars", upload.single("mainImage"), (req, res) => {
  const {
    brand,
    model,
    year,
    rentPerDay,
    seats,
    transmission,
    fuel,
    ac,
    gps,
    airbags,
  } = req.body;

  const mainImage = req.file ? req.file.filename : null;

  if (!brand || !model || !year || !rentPerDay) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const query = `INSERT INTO cars 
    (brand, model, year, rentPerDay, seats, transmission, fuel, ac, gps, airbags, mainImage)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const params = [
    brand,
    model,
    year,
    rentPerDay,
    seats || null,
    transmission || null,
    fuel || null,
    ac ? 1 : 0,
    gps ? 1 : 0,
    airbags ? 1 : 0,
    mainImage,
  ];

  db.query(query, params, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: "Car added successfully", carId: result.insertId });
  });
});

module.exports = router;