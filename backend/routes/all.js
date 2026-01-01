const express = require("express");
const router = express.Router();
const db = require("../connection");

//get l kel lcars
router.get("/api/all", (req, res) => {
  const sql = "SELECT * FROM cars ORDER BY car_id ASC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

//delete
router.delete("/api/cars/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM cars WHERE car_id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Car deleted successfully" });
  });
});

//update
router.put("/api/cars/:id", (req, res) => {
  const { id } = req.params;
  const {
    brand,
    model,
    year,
    rentPerDay,
    seats,
    transmission,
    fuel,
  } = req.body;

  const sql = `
    UPDATE cars SET
      brand = ?,
      model = ?,
      year = ?,
      rentPerDay = ?,
      seats = ?,
      transmission = ?,
      fuel = ?
    WHERE car_id = ?
  `;

  db.query(
    sql,
    [brand, model, year, rentPerDay, seats, transmission, fuel, id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Car updated successfully" });
    }
  );
});

module.exports = router;
