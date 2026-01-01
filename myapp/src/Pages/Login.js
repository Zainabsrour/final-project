import React, { useState } from "react";
import { Form, Button, Container, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("http://localhost:3000/login", formData);
    const user = res.data;
    localStorage.setItem("user", JSON.stringify(user));
    if (user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/home");
    }
  } catch (err) {
    console.error(err);
    if (err.response && err.response.status === 401) {
      alert("Email or password incorrect");
    } else {
      alert("Server error");
    }
  }
};

  return (
    <Container className="login-page">
      <Card className="login-card shadow">
        <h3 className="text-center mb-4">Login</h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="password">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100 login-btn">
            Login
          </Button>

          <div className="text-center mt-3">
            <small className="muted-text">
              Don’t have an account?{" "}
              <Link to="/signup" className="signup-link">
                Sign Up
              </Link>
            </small>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

