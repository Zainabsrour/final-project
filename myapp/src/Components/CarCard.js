

// CarCard.js
import React from "react";
import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <div className="card h-100 shadow-sm">
      {/* 3m njeb l image*/}
      <img
        src={`http://localhost:3000/images/${car.mainImage}`}
        className="card-img-top"
        style={{ height: 180, objectFit: "cover" }}
      />

      {/* 3m njeb l details lm7toten mn database*/}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{car.brand} {car.model}</h5>
        <p className="text-muted small">{car.year}</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span>${car.rentPerDay}/day</span>

          {/* hl2 hun submit*/}
          <Link to={`/cars/${car.car_id}`} className="btn btn-primary btn-sm">
            view
          </Link>
        </div>
      </div>
    </div>
  );
}


