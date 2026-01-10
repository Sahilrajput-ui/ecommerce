import React, { useState } from "react";
import "./Header.css";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");
  const isLoggedIn = !!loggedUser?.email;

  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.length;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      <div className="container nav-wrapper">

        {/* Logo - always visible */}
        <div className="header-left">
          <h2 className="logo" onClick={() => navigate("/")}>
            BIG BASKET
          </h2>
        </div>

        {/* Desktop Center + Right */}
        <div className="header-desktop-right">

          {/* Category (desktop only) */}
          <div className="nav-item center-item desktop-only">
            <MdCategory className="icon" />
            <span>Category</span>
          </div>

          {/* Cart */}
          <div
            className="nav-item cart-item"
            onClick={() => navigate("/addtocart")}
          >
            <div className="cartWrapper">
              <FaShoppingCart className="icon" />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </div>
            <span className="nav-text">Cart</span>
          </div>

          {/* Wishlist */}
          <div className="nav-item desktop-only" onClick={() => navigate("/addwishlist")}>
            <img src="/love.png" className="wishlist-header-icon" alt="wishlist" />
            <span className="nav-text">Wishlist</span>
          </div>

          {/* Auth Buttons */}
          <div className="auth-buttons desktop-only">
            {!isLoggedIn ? (
              <>
                <button className="btn-outline" onClick={() => navigate("/login")}>
                  Login
                </button>
                <button className="btn-primary" onClick={() => navigate("/signup")}>
                  Sign Up
                </button>
              </>
            ) : (
              <button
                className="btn-logout"
                onClick={() => {
                  localStorage.removeItem("loggedUser");
                  navigate("/login");
                }}
              >
                Logout
              </button>
            )}
          </div>

          {/* Hamburger - only on mobile */}
          <button className="hamburger mobile-only" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Slide in from right */}
      <div className={`mobile-menu ${isMenuOpen ? "active" : ""}`}>
        <div className="mobile-menu-content">
          <div className="mobile-nav-item" onClick={() => { navigate("/"); setIsMenuOpen(false); }}>
            Home
          </div>
          <div className="mobile-nav-item" onClick={() => { navigate("/addtocart"); setIsMenuOpen(false); }}>
            Cart ({cartCount})
          </div>
          <div className="mobile-nav-item" onClick={() => { navigate("/addwishlist"); setIsMenuOpen(false); }}>
            Wishlist
          </div>
          <div className="mobile-nav-item" onClick={() => { navigate("/category"); setIsMenuOpen(false); }}>
            Categories
          </div>

          <div className="mobile-auth">
            {!isLoggedIn ? (
              <>
                <button className="btn-outline full-width" onClick={() => { navigate("/login"); setIsMenuOpen(false); }}>
                  Login
                </button>
                <button className="btn-primary full-width" onClick={() => { navigate("/signup"); setIsMenuOpen(false); }}>
                  Sign Up
                </button>
              </>
            ) : (
              <button
                className="btn-logout full-width"
                onClick={() => {
                  localStorage.removeItem("loggedUser");
                  navigate("/login");
                  setIsMenuOpen(false);
                }}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Overlay when menu is open */}
      {isMenuOpen && <div className="mobile-overlay" onClick={toggleMenu} />}
    </header>
  );
};

export default Header;