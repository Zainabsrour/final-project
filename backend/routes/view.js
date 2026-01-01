const express = require("express");
const router = express.Router();
const db = require("../connection"); 

// endpoint ljeb l car 7asab l id kawno unique
router.get("/cars/:id", (req, res) => {
  const carId = req.params.id;
  const query = "SELECT * FROM cars WHERE car_id = ?";
  db.query(query, [carId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ error: "Car not found" });
    res.json(result[0]);
  });
});

module.exports = router;

