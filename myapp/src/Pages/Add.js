// Add.js
import React, { useState } from "react";
import axios from "axios";
import "../styles/Add.css";

export default function Add() {
  const [car, setCar] = useState({
    mainImage: null,
    brand: "",
    model: "",
    year: "",
    rentPerDay: "",
    seats: "",
    transmission: "",
    fuel: "",
    ac: false,
    gps: false,
    airbags: false,
  });

  const [showDetails, setShowDetails] = useState(false);
  const [preview, setPreview] = useState(null);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setCar({ ...car, mainImage: file });
    setPreview(URL.createObjectURL(file)); // preview
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCar({
      ...car,
      [name]: type === "checkbox" ? checked : value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      for (let key in car) {
        formData.append(key, car[key]);
      }

      await axios.post("http://localhost:3000/api/cars", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Car added successfully!");
      setCar({
        mainImage: null,
        brand: "",
        model: "",
        year: "",
        rentPerDay: "",
        seats: "",
        transmission: "",
        fuel: "",
        ac: false,
        gps: false,
        airbags: false,
      });
      setPreview(null);
      setShowDetails(false);
    } catch (err) {
      console.error(err);
      alert("Error adding car!");
    }
  };

  return (
    <div className="add-container">
      <h2>Add New Car</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        {/* Preview */}
        {preview && (
          <div className="preview-box">
            <img src={preview} alt="Preview" />
            <h4>
              {car.brand} {car.model} ({car.year})
            </h4>
            <p>${car.rentPerDay}/day</p>
          </div>
        )}

        {/* Main Section */}
        <div className="main-section">
          <label>
            Car Image:
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </label>
          <input
            type="text"
            name="brand"
            value={car.brand}
            onChange={handleChange}
            placeholder="Brand"
            required
          />
          <input
            type="text"
            name="model"
            value={car.model}
            onChange={handleChange}
            placeholder="Model"
            required
          />
          <input
            type="number"
            name="year"
            value={car.year}
            onChange={handleChange}
            placeholder="Year"
            required
          />
          <input
            type="number"
            name="rentPerDay"
            value={car.rentPerDay}
            onChange={handleChange}
            placeholder="Rent per day"
            required
          />
          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            className="view-btn"
          >
            {showDetails ? "Hide Details" : "View Details"}
          </button>
        </div>

        {/* Details Section */}
        {showDetails && (
          <div className="details-section">
            <input
              type="number"
              name="seats"
              value={car.seats}
              onChange={handleChange}
              placeholder="Seats"
              required
            />
            <input
              type="text"
              name="transmission"
              value={car.transmission}
              onChange={handleChange}
              placeholder="Transmission"
              required
            />
            <input
              type="text"
              name="fuel"
              value={car.fuel}
              onChange={handleChange}
              placeholder="Fuel"
              required
            />
            <label>
              <input
                type="checkbox"
                name="ac"
                checked={car.ac}
                onChange={handleChange}
              />{" "}
              AC
            </label>
            <label>
              <input
                type="checkbox"
                name="gps"
                checked={car.gps}
                onChange={handleChange}
              />{" "}
              GPS
            </label>
            <label>
              <input
                type="checkbox"
                name="airbags"
                checked={car.airbags}
                onChange={handleChange}
              />{" "}
              Airbags
            </label>
          </div>
        )}

        <button type="submit" className="submit-btn">
          Add Car
        </button>
      </form>
    </div>
  );
}
