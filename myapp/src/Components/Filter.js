import React from "react";
import '../styles/same.css';
export default function Filter({ brands, selectedBrand, setSelectedBrand, maxPrice, setMaxPrice, applyFilter, resetFilter }) {
  return (
    <div className="row mb-4 g-2 samefont">
      {/* Brand Filter */}
      <div className="col-12 col-md-4 samefont" >
        <select className="form-select samefont" value={selectedBrand} onChange={e => setSelectedBrand(e.target.value)}>
          <option value="" className="samefont">All Brands</option>
          {brands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      {/* Max Price Filter */}
      <div className="col-12 col-md-4">
        <input
          type="number"
          className="form-control"
          placeholder="Max Price per Day"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="col-12 col-md-4 d-flex gap-2">
        <button className="btn btn-primary flex-grow-1 samefont" onClick={applyFilter}>Apply Filter</button>
        <button className="btn btn-secondary flex-grow-1 samefont" onClick={resetFilter}>Reset</button>
      </div>
    </div>
  );
}
