import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import '../styles/same.css';
export default function RentForm({ car, setShowForm }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [location, setLocation] = useState("");

  const handleTotalPrice = () => {
    if (!fromDate || !toDate) return 0;
    const diffTime = new Date(toDate) - new Date(fromDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays * car.rentPerDay;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingData = {
      car: car.model,
      name,
      email,
      fromDate,
      toDate,
      location,
      totalPrice: handleTotalPrice(),
    };
    console.log("Booking:", bookingData);
    alert(`Booking confirmed!\nTotal: $${bookingData.totalPrice}`);
    setShowForm(false);
  };

  return (
    <Modal show={true} onHide={() => setShowForm(false)}>
      <Modal.Header closeButton>
        <Modal.Title className="samefont">Rent {car.brand} {car.model}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit} className="samefont">
          <Form.Group className="mb-2">
            <Form.Label>Name</Form.Label>
            <Form.Control value={name} onChange={e => setName(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>From Date</Form.Label>
            <Form.Control type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>To Date</Form.Label>
            <Form.Control type="date" value={toDate} onChange={e => setToDate(e.target.value)} required />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Location</Form.Label>
            <Form.Control value={location} onChange={e => setLocation(e.target.value)} required />
          </Form.Group>

          <p><strong>Total Price:</strong> ${handleTotalPrice()}</p>

          <Button variant="primary" type="submit" className="me-2 samefont">Confirm</Button>
          <Button variant="secondary" type="button"  className="samefont" onClick={() => setShowForm(false)}>Cancel</Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
