import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>E-Mart</h3>
          <p>Your one-stop shop for all your needs. Quality products at affordable prices.</p>
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">💼</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/mobiles">Mobiles</Link></li>
            <li><Link to="/computers">Computers</Link></li>
            <li><Link to="/furniture">Furniture</Link></li>
            <li><Link to="/kitchen">Kitchen</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/watch">Watches</Link></li>
            <li><Link to="/men">Men's Wear</Link></li>
            <li><Link to="/woman">Women's Wear</Link></li>
            <li><Link to="/fridge">Fridge</Link></li>
            <li><Link to="/ac">AC</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><Link to="/cart">My Cart</Link></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <div className="contact-info">
            <p>📧 support@e-mart.com</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📍 123 Commerce St, City, State 12345</p>
          </div>
          <div className="newsletter">
            <h5>Subscribe to Newsletter</h5>
            <div className="newsletter-input">
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2024 E-Mart. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;