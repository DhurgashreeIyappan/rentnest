import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
  <div className="logo">🏠 RentNest</div>
  <div>
    <Link to="/">Home</Link>
    <Link to="/listings">Browse</Link>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>
    <Link to="/">Home</Link>
  </div>
</nav>

  );
}

export default Navbar;
