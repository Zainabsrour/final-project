import React from "react";
import CarCard from "./CarCard";
import '../styles/same.css';

export default function CarsList({ cars }) {
  if (!cars.length) return <p className="samefont">No Cars Available </p>;

  return (
    <div className="row g-3">
      {cars.map(car => (
        <div key={car.car_id} className="col-12 col-sm-6 col-md-4 col-lg-3 samefont">
          <CarCard car={car} />
        </div>
      ))}
    </div>
  );
}

