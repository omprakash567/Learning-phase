import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setMessage("All fields are required!");
      return;
    }

    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters!");
      return;
    }

    setMessage("Login Successful!");
  };

  const handleForgotPassword = () => {
    alert("Redirecting to password recovery page...");
  };

  return (
    <div className="container">
      <div className="login-box">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="forgot-password">
            <span onClick={handleForgotPassword}>
              Forgot Password?
            </span>
          </div>

          <button type="submit">Login</button>

          <p className="message">{message}</p>
        </form>
      </div>
    </div>
  );
}

export default App;