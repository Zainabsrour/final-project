import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios"; 
import '../styles/same.css';
import { Container, Row, Col, Card, ListGroup, Button } from "react-bootstrap";
import RentForm from "../Components/RentForm";

export default function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(""); 
  const [showForm, setShowForm] = useState(false); 

  useEffect(() => {
    axios.get(`http://localhost:3000/cars/${id}`).then(res => {
        setCar(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.response?.data?.error || "Error fetching car");
        setLoading(false);
      });
  }, [id]);




  if (error) return <h2 className="text-center mt-5">{error}</h2>;
  if (!car) return <h2 className="text-center mt-5">Car not found</h2>;



  return (
    <Container className="mt-5 samefont">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img 
              variant="top" 
              src={`http://localhost:3000/images/${car.mainImage}`} 
              alt={car.model} 
            />
          </Card>
        </Col>
        <Col md={6}>
          <h2 className="mb-3">{car.brand} {car.model} ({car.year})</h2>
          <h4 className="text-primary mb-3">${car.rentPerDay} / day</h4>
          <p>{car.description}</p>

          <ListGroup className="mb-3">
            <ListGroup.Item className="d-flex justify-content-between border-2 border-secondary">
              <span><strong>Seats:</strong></span>
              <span>{car.seats}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between border-2 border-secondary">
              <span><strong>Transmission:</strong></span>
              <span>{car.transmission}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between border-2 border-secondary">
              <span><strong>Fuel:</strong></span>
              <span>{car.fuel}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between border-2 border-secondary">
              <span><strong>AC:</strong></span>
              <span>{car.ac ? "Yes" : "No"}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between border-2 border-secondary">
              <span><strong>GPS:</strong></span>
              <span>{car.gps ? "Yes" : "No"}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between border-2 border-secondary">
              <span><strong>Airbags:</strong></span>
              <span>{car.airbags}</span>
            </ListGroup.Item>
          </ListGroup>

          <Button variant="primary" onClick={() => setShowForm(true)} className="mt-3">
            Rent Now
          </Button>

          {showForm && <RentForm car={car} setShowForm={setShowForm} />}
        </Col>
      </Row>
    </Container>
  );
}

