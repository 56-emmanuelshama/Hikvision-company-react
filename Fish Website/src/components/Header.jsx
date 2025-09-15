import React from "react";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <div className="welcome">
      <h1>Welcome to Wilkotech</h1>
      <div className="nav-links">
        <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
        
        <Link to="/products">Products</Link>

        <div className="dropdown">
          <Link to="/categories" className="dropdown-link">Categories ⬇</Link>
          <ul className="dropdown-menu">
            <li><Link to="/products/ethernet">Ethernet Cables</Link></li>
            <li><Link to="/products/cctv">CCTV Cables</Link></li>
            <li><Link to="/products/fiber">Fiber Optic Cables</Link></li>
            <li><Link to="/products/hdmi">HDMI Cables</Link></li>
            <li><Link to="/products/power">Power Cables</Link></li>
          </ul>
        </div>

        <Link to="/cart">Cart</Link>
      
        <Link to="/contact">Contact Us</Link>
      </div>
    </div>
  );
};

export default Header;
