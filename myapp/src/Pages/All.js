import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/All.css";

function All() {
  const [cars, setCars] = useState([]);
  const [edit, setEditingCar] = useState(null);

  const fetchCars = () => {
    axios.get("http://localhost:3000/api/all").then((res) => {
      setCars(res.data);
    });
  };

  useEffect(() => {
    fetchCars();
  }, []);

  //el delte
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this car?")) return;

    axios.delete(`http://localhost:3000/api/cars/${id}`).then(fetchCars);
  };



  // el upda
  const handleUpdate = () => {
    axios
      .put(
        `http://localhost:3000/api/cars/${edit.car_id}`,
        edit
      )
      .then(() => {
        setEditingCar(null);
        fetchCars();
      });
  };

  return (
    <div className="all-container">
      <h2>All Cars</h2>

      <table className="cars-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Year</th>
            <th>Rent/Day</th>
            <th>Seats</th>
            <th>Transmission</th>
            <th>Fuel</th>
            <th>Available</th>
            <th>AC</th>
            <th>GPS</th>
            <th>Airbags</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {cars.map((car) => (
            <tr key={car.car_id}>
              <td>{car.car_id}</td>
              <td>{car.brand}</td>
              <td>{car.model}</td>
              <td>{car.year}</td>
              <td>${car.rentPerDay}</td>
              <td>{car.seats}</td>
              <td>{car.transmission}</td>
              <td>{car.fuel}</td>
              <td>{car.available ? "Yes" : "No"}</td>
              <td>{car.ac ? "✔" : "✖"}</td>
              <td>{car.gps ? "✔" : "✖"}</td>
              <td>{car.airbags ? "✔" : "✖"}</td>
              <td className="actions">
                <button
                  className="edit-btn"
                  onClick={() => setEditingCar(car)}
                >
                  ✏️
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(car.car_id)}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

   
      {edit && (
        <div className="edit-box">
          <h3>Edit Car</h3>

          <div className="edit-grid">
            <input value={edit.brand} onChange={(e)=>setEditingCar({...edit, brand:e.target.value})} placeholder="Brand"/>
            <input value={edit.model} onChange={(e)=>setEditingCar({...edit, model:e.target.value})} placeholder="Model"/>
            <input value={edit.year} onChange={(e)=>setEditingCar({...edit, year:e.target.value})} placeholder="Year"/>
            <input value={edit.rentPerDay} onChange={(e)=>setEditingCar({...edit, rentPerDay:e.target.value})} placeholder="Rent per day"/>
            <input value={edit.seats} onChange={(e)=>setEditingCar({...edit, seats:e.target.value})} placeholder="Seats"/>
            <input value={edit.transmission} onChange={(e)=>setEditingCar({...edit, transmission:e.target.value})} placeholder="Transmission"/>
            <input value={edit.fuel} onChange={(e)=>setEditingCar({...edit, fuel:e.target.value})} placeholder="Fuel"/>
          </div>

          <div className="checkboxes">
            <label><input type="checkbox" checked={edit.available} onChange={(e)=>setEditingCar({...edit, available:e.target.checked})}/> Available</label>
            <label><input type="checkbox" checked={edit.ac} onChange={(e)=>setEditingCar({...edit, ac:e.target.checked})}/> AC</label>
            <label><input type="checkbox" checked={edit.gps} onChange={(e)=>setEditingCar({...edit, gps:e.target.checked})}/> GPS</label>
            <label><input type="checkbox" checked={edit.airbags} onChange={(e)=>setEditingCar({...edit, airbags:e.target.checked})}/> Airbags</label>
          </div>

          <div className="edit-actions">
            <button className="save-btn" onClick={handleUpdate}>Save</button>
            <button className="cancel-btn" onClick={()=>setEditingCar(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default All;