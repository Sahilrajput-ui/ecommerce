import React, { useState } from "react";
import "./Home.css";
import Header from "../header/Header";
import ProductList from "../productlist/ProductList";

const Home = () => {
  return (
    <>
      <Header />
      <div className="home-banner">
        <img src="/logo.jpg" alt="Shop Banner" className="banner-img" />
      </div>
      <ProductList />
    </>
  );
};

export default Home;
