import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ user, handleLogout, cartCount }) => {
  if (!user) {
    return null;
  }

  return (
    <header className="header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-left">
  
          </div>
          <div className="header-top-right">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/faq">FAQs</Link>
          </div>
        </div>
      </div>
      <div className="header-middle">
        <div className="container">
          <div className="header-middle-left">
            <Link to="/" className="navbar-logo">
              Dukaan
            </Link>
          </div>
          <div className="header-middle-center">
            <div className="search-bar">
              <input type="text" placeholder="Search for products..." />
              <button><i className="fa fa-search"></i></button>
            </div>
          </div>
          <div className="header-middle-right">
            {user ? (
              <div className="header-icon" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                <i className="fa fa-sign-out"></i>
                <span>Logout</span>
              </div>
            ) : (
              <Link to="/login" className="header-icon">
                <i className="fa fa-user-o"></i>
                <span>Account</span>
              </Link>
            )}
            <Link to="/cart" className="header-icon cart-icon">
              <i className="fa fa-shopping-bag"></i>
              <span>Cart</span>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="header-bottom">
        <div className="container">
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-links">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/products" className="nav-links">
                Shop
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
