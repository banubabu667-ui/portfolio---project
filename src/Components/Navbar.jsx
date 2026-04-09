import React from 'react';
import './nav.css'
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h1>penacin</h1>

      <ul>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/project">Project</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
