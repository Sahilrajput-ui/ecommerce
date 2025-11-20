import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./components/Login";
import SignUp from "./components/SignUp";
import { Route, Routes } from "react-router-dom";
import PublicRoute from "./components/publicroute/PublicRoute";
import Home from "./components/home/Home";
import { useSelector } from "react-redux";
import AddToCart from "./redux/AddToCart";
import AddWishList from "./components/wishlists/AddWishList";
import Header from "./components/header/Header";
import ProductList from "./components/productlist/ProductList";

function App() {
  const items = useSelector((state) => state.cart.items);
  
  console.log(items, "this is utens");
  


  return (
    <div>
     
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route element={<PublicRoute />}>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
        </Route>
          <Route path="/home" element={<Home />} />
        <Route path="/addtocart" element={<AddToCart />} />
       <Route path="/addwishlist" element={<AddWishList/>}/>
      </Routes>
       <ToastContainer position="top-center" autoClose={1500} />
     
      
    </div>
  );
}
export default App;
