import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">My Portfolio</h2>
      <ul className="nav-links">
        <li><Link to="/" className="btn-nav">Home</Link></li>
        <li><Link to="/about" className="btn-nav">About</Link></li>
        <li><Link to="/education" className="btn-nav">Education</Link></li>
        <li><Link to="/skills" className="btn-nav">Skills</Link></li>
        <li><Link to="/projects" className="btn-nav">Projects</Link></li>
        <li><Link to="/resume" className="btn-nav">Resume</Link></li>
        <li><Link to="/contact" className="btn-nav">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
