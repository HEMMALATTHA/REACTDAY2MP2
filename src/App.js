// src/App.js
import React from "react";
import Temperature from "./Temperature";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>🌡 Temperature Display</h1>
      <Temperature value={35} />
      <Temperature value={10} />
      <Temperature value={22} />
    </div>
  );
}

export default App;
