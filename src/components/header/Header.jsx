import React, { useState } from "react";
import "./Header.css";
import { FaShoppingCart } from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const navigate = useNavigate();

  // ✅ SAFE localStorage parsing to stop auto-login issue
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser") || "null");

  // ✅ Better check for login
  const isLoggedIn = !!loggedUser?.email;

  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.length;

  return (
    <header className="header">
      <div className="container nav-wrapper">

        {/* Logo */}
        <div className="header-left">
          <h2 className="logo" onClick={() => navigate("/")}>
            BIG BASKET
          </h2>
        </div>

        {/* Category */}
        <div className="header-center">
          <div className="nav-item center-item">
            <MdCategory className="icon" />
            <span>Category</span>
          </div>
        </div>

        {/* Right Section */}
        <div className="header-right">

          {/* Cart */}
          <div
            className="nav-item"
            onClick={() => navigate("/addtocart")}
            style={{ position: "relative" }}
          >
            <FaShoppingCart className="icon" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            <span>Cart</span>
          </div>

          {/* Wishlist */}
          <div className="nav-item" onClick={() => navigate("/addwishlist")}>
            <img src="/love.png" className="wishlist-header-icon" />
            <span>Wishlist</span>
          </div>

          {/* LOGIN / SIGNUP / LOGOUT */}
          {!isLoggedIn ? (
            <div>
              <button
                className="btn-outline"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="btn-primary"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </button>
            </div>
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
      </div>
    </header>
  );
};

export default Header;
