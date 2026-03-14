import React, { useState } from "react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="navbar-section">
      <div className="navSection">
        <Link to="/" className="custom-link">
          <div className="title">
            <h2>E-Mart</h2>
          </div>
        </Link>

        <div className="search">
          <input type="text" placeholder="Search products..." />
        </div>

        <div className="user">
          <div className="user-detail">Sign In / Sign Up</div>
          <Link to="/cart">
            <div className="cart">
              Cart
              <span>{cartItems.length}</span>
            </div>
          </Link>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className={`subMenu ${menuOpen ? 'menu-open' : ''}`}>
        <ul>
          <Link to="/mobiles" className="custom-link">
            <li>Mobiles</li>
          </Link>
          <Link to="/computers" className="custom-link">
            <li>Computers</li>
          </Link>
          <Link to="/watch" className="custom-link">
            <li>Watches</li>
          </Link>
          <Link to="/men" className="custom-link">
            <li>Men's Wear</li>
          </Link>
          <Link to="/woman" className="custom-link">
            <li>Women's Wear</li>
          </Link>
          <Link to="/furniture" className="custom-link">
            <li>Furniture</li>
          </Link>
          <Link to="/kitchen" className="custom-link">
            <li>Kitchen</li>
          </Link>
          <Link to="/fridge" className="custom-link">
            <li>Fridge</li>
          </Link>
          <Link to="/" className="custom-link">
            <li>Books</li>
          </Link>
          <Link to="/" className="custom-link">
            <li>Speakers</li>
          </Link>
          <Link to="/" className="custom-link">
            <li>TV's</li>
          </Link>
          <Link to="/ac" className="custom-link">
            <li>AC</li>
          </Link>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
