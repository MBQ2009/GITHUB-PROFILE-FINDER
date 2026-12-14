import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <i className="bi bi-github"></i>
        DEV<span>FINDER</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#profile">Profile</a>
        <a href="#repositories">Repositories</a>
      </div>

      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="github-link"
      >
        <i className="bi bi-github"></i>
        GitHub
      </a>
    </nav>
  );
};

export default Navbar;
