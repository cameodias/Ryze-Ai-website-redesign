import React from 'react';
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <h2 className="logo">Ryze AI</h2>

      <nav className="nav-links">
        <Link to="/">
          <img src="/icons/house.png" alt="Home" />
          <span>Home</span>
        </Link>

        <Link to="/product">
          <img src="/icons/shopping-basket.png" alt="Product" />
          <span>Product</span>
        </Link>

        <Link to="/pricing">
          <img src="/icons/indian-rupee.png" alt="Pricing" />
          <span>Pricing</span>
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;