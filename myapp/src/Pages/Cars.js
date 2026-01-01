import React, { useEffect, useState } from "react";
import axios from "axios";
import CarsList from "../Components/CarsList";
import Filter from "../Components/Filter";
import '../styles/same.css';

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Collect brands from all cars for filter UI
  const [allBrands, setAllBrands] = useState([]);


  // Load all cars initially
  useEffect(() => {
    fetchCars();
  }, []);


//btjeb l cars wmmkn n3ml filter
  const fetchCars = (brand, maxPrice) => {
    let url = "http://localhost:3000/cars";
    const params = {};
    if (brand) params.brand = brand;
    if (maxPrice) params.maxPrice = maxPrice;

    axios.get(url, { params }).then(res => {
        setCars(res.data);
        if (!allBrands.length) {
          const brands = [...new Set(res.data.map(c => c.brand))];
          setAllBrands(brands);
        }
      })
      .catch(err => console.error("Error fetching cars:", err));
  };




  // Apply filter 
  const applyFilter = () => {
    fetchCars(selectedBrand, maxPrice);
  };



  // Reset filter
  const resetFilter = () => {
    setSelectedBrand("");
    setMaxPrice("");
    fetchCars();
  };



  return (
    <div className="container py-4">
      <h2 className="mb-4 text-dark text-center py-5 samefont">
        Available Cars for Rent
      </h2>
      <Filter
        brands={allBrands}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        applyFilter={applyFilter}
        resetFilter={resetFilter}
      />
      <CarsList cars={cars} />
    </div>
  );
}




