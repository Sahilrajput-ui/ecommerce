import React, { useEffect, useState } from "react";
import "./ProductList.css";
import { addToCart } from "../../redux/cartSlice";
import { useDispatch } from "react-redux";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ProductList = () => {
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

  const wishlistItems = useSelector((state) => state?.wishlist?.items);
  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data.products, "products");
        setProducts(data.products);
        setFilteredProducts(data.products);

        setTimeout(() => {
          setLoading(false);
        }, 1000);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const handleCart = (item) => {
    if (!loggedUser) {
      navigate("/login");
      return;
    }
    dispatch(addToCart(item));
    toast.success("your item is added in your cart");
  };

  const handleWishlist = (product) => {
    if (!loggedUser) {
      navigate("/login");
      return;
    }
    dispatch(toggleWishlist(product));
  };

  const isWishlisted = (id) => wishlistItems.some((item) => item.id === id);

  const handleFilter = () => {
    if (searchTerm) {
      const filterdItems = products.filter(
        (item) => item.title.toLowerCase() === searchTerm.toLowerCase()
      );
      setFilteredProducts(filterdItems);
    } else {
      setFilteredProducts(products);
    }
  };

  const handleClear = () => {
    setSearchTerm("");
    setFilteredProducts(products);
  };
  return (
    <div className="product-container">
      {loading ? (
        <div className="loader-container">
          <div className="loader-spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="div">
          <h2 className="product-title"> Latest Products</h2>
          <div className="search-box">
            <input
              type="text"
              value={searchTerm}
              placeholder="Search products..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button onClick={handleFilter}>Search</button>
            <button onClick={handleClear}>Clear</button>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <img
                  src={
                    !isWishlisted(product.id) ? "/love.png" : "/wishlist.png"
                  }
                  className="wishlist-icon"
                  style={{ width: "20px" }}
                  onClick={() => {
                    handleWishlist(product);
                    toast.success(
                      `${
                        isWishlisted(product.id)
                          ? "Product removed from wishlist successfully"
                          : "Product added to wishlist successfully"
                      }`
                    );
                  }}
                />

                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="product-image"
                />
                <h3 className="product-name">{product.title}</h3>
                <p className="product-price">₹{product.price}</p>
                <button className="add-btn" onClick={() => handleCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
