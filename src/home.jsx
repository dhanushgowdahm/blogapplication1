import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validCredentials } from "./credentials";

function Home() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleClick = () => {
    // Reset error message
    setError("");

    // Validate credentials
    if (credentials.email === validCredentials.email && credentials.password === validCredentials.password) {
      // Successful login - redirect to contact page
      navigate("/contact");
    } else {
      // Invalid credentials
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h1>Home Page</h1>
      <p>Welcome to the Home Page of our React App!</p>
      
      <div style={{ marginTop: "30px" }}>
        <h2>Login</h2>
        
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: "5px" }}>
            Email:
          </label>
          <input
            type="email"
            id="email"
            value={credentials.email}
            onChange={(e) => setCredentials({...credentials, email: e.target.value})}
            placeholder="Enter your email"
            style={{ 
              width: "100%", 
              padding: "8px", 
              border: "1px solid #ccc", 
              borderRadius: "4px" 
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="password" style={{ display: "block", marginBottom: "5px" }}>
            Password:
          </label>
          <input
            type="password"
            id="password"
            value={credentials.password}
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            placeholder="Enter your password"
            style={{ 
              width: "100%", 
              padding: "8px", 
              border: "1px solid #ccc", 
              borderRadius: "4px" 
            }}
          />
        </div>

        {error && (
          <div style={{ 
            color: "red", 
            marginBottom: "15px", 
            fontSize: "14px" 
          }}>
            {error}
          </div>
        )}

        <button
          onClick={handleClick}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Login
        </button>

        <div style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
          <p>Test credentials:</p>
          <p>Email: user@example.com</p>
          <p>Password: password123</p>
        </div>
      </div>
    </div>
  );
}

export default Home;