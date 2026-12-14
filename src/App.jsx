import React, { useState, useEffect } from "react";
import "./App.css";
import Home from "./pages/Home";

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("github-theme") !== "light";
  });

  useEffect(() => {
    localStorage.setItem(
      "github-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>

      <header className="theme-header">

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

      </header>

      <Home />

    </div>
  );
}

export default App;