import React from "react";
import { mobileData } from "../data/mobiles";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

const MobileSingle = () => {
  const { id } = useParams();
  const { addToCart, cartItems } = useCart();
  const product = mobileData.find((item) => item.id === id);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="product-not-found">
          <h2>Product not found</h2>
          <p>The product you're looking for doesn't exist.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="product-detail-page">
        <div className="product-container">
          <div className="product-image-section">
            <img src={product.image} alt={product.model} className="product-main-image" />
          </div>
          <div className="product-info-section">
            <div className="product-header">
              <h1 className="product-title">{product.company} {product.model}</h1>
              <div className="product-rating">
                <span className="stars">★★★★★</span>
                <span className="rating-text">(4.5)</span>
              </div>
            </div>

            <div className="product-price">
              <span className="current-price">${product.price}</span>
              <span className="original-price">${Math.round(product.price * 1.2)}</span>
              <span className="discount">17% off</span>
            </div>

            <div className="product-description">
              <h3>Product Details</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-features">
              <h3>Key Features</h3>
              <ul>
                <li>Latest technology</li>
                <li>High performance</li>
                <li>Long battery life</li>
                <li>Premium design</li>
              </ul>
            </div>

            <div className="product-actions">
              <button
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
              <button className="buy-now-btn">Buy Now</button>
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-label">Brand:</span>
                <span className="meta-value">{product.company}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">Mobile</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Availability:</span>
                <span className="meta-value in-stock">In Stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileSingle;
