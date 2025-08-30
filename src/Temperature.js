// src/Temperature.js
import React from "react";

function Temperature({ value }) {
  let status = "";

  if (value > 30) {
    status = "Hot 🌞";
  } else if (value < 15) {
    status = "Cold ❄️";
  } else {
    status = "Normal 🌤️";
  }

  return (
    <div style={{ 
      padding: "20px", 
      border: "2px solid black", 
      borderRadius: "8px", 
      textAlign: "center", 
      width: "200px",
      margin: "20px auto",
      backgroundColor: value > 30 ? "#ffcccb" : value < 15 ? "#add8e6" : "#d3ffd3"
    }}>
      <h2>Temperature: {value}°C</h2>
      <h3>Status: {status}</h3>
    </div>
  );
}

export default Temperature;
