import React from 'react';
import '../styles/Header.css';

/**
 * Amazon-style Header Component
 */
const Header = ({ onLogoClick }) => {
  return (
    <header className="amazon-header">
      <div className="header-top">
        <div className="logo" onClick={onLogoClick}>
          <span className="logo-text">🚀 Dynamic UI</span>
        </div>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="search-input"
          />
          <button className="search-btn">Search</button>
        </div>
        <div className="header-actions">
          <div className="account-section">
            <span className="label">Hello, Sign in</span>
            <span className="account">Account</span>
          </div>
          <div className="returns-section">
            <span className="label">Returns</span>
            <span className="orders">& Orders</span>
          </div>
          <div className="cart-section">
            <span className="cart-icon">🛒</span>
            <span className="label">Cart</span>
          </div>
        </div>
      </div>

      <div className="header-bottom">
        <div className="category-menu">
          <span className="menu-item">📦 All</span>
          <span className="menu-item">⚡ Fresh</span>
          <span className="menu-item">🖥️ Electronics</span>
          <span className="menu-item">👕 Fashion</span>
          <span className="menu-item">🏠 Home</span>
          <span className="menu-item">🎬 Entertainment</span>
        </div>
      </div>
    </header>
  );
};

export default Header;