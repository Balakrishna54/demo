import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Mobiles", path: "/mobiles", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop", description: "Latest smartphones and accessories" },
  { name: "Computers", path: "/computers", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop", description: "Laptops, desktops and peripherals" },
  { name: "Watches", path: "/watch", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop", description: "Smartwatches and fashion timepieces" },
  { name: "Men's Wear", path: "/men", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop", description: "Stylish clothing for men" },
  { name: "Women's Wear", path: "/woman", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=200&fit=crop", description: "Fashion and apparel for women" },
  { name: "Furniture", path: "/furniture", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop", description: "Home and office furniture" },
  { name: "Kitchen", path: "/kitchen", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop", description: "Kitchen appliances and tools" },
  { name: "Fridge", path: "/fridge", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop", description: "Refrigerators and cooling appliances" },
  { name: "AC", path: "/ac", image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=300&h=200&fit=crop", description: "Air conditioners and cooling systems" },
];

const Products = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to E-Mart</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link to="/mobiles" className="hero-btn">Shop Now</Link>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop" alt="Shopping" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2>Shop by Category</h2>
        <div className="proSection">
          {categories.map((category, index) => (
            <Link key={index} to={category.path} className="custom-link">
              <div className="imgBox category-card">
                <img className="proImage" src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <h2>Featured Products</h2>
        <div className="featured-grid">
          {/* This could be populated with actual featured products */}
          <div className="featured-item">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop" alt="Featured" />
            <h4>Latest Smartphone</h4>
            <p>$299</p>
          </div>
          <div className="featured-item">
            <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop" alt="Featured" />
            <h4>Powerful Laptop</h4>
            <p>$899</p>
          </div>
          <div className="featured-item">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop" alt="Featured" />
            <h4>Smart Watch</h4>
            <p>$199</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
