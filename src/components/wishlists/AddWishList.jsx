import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Wishlist.css";
import { toggleWishlist } from "../../redux/wishlistSlice";
import { toast } from "react-toastify";

const AddWishList = () => {
  const items = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch();
  const isWishlisted = (id) => items.some((item) => item.id === id);

  return (
    <div className="wishlist-container">
      <h2 className="wishlist-title">Your Wishlist</h2>

      {items.length === 0 ? (
        <p className="empty-text">No items added yet</p>
      ) : (
        <div className="wishlist-grid">
          {items.map((item) => (
            <div key={item.id} className="wishlist-card">
              <img
                src={!isWishlisted(item.id) ? "/love.png" : "/wishlist.png"}
                className="wishlist-icon"
                style={{ width: "20px" }}
                onClick={() => {
                  dispatch(toggleWishlist(item));
                  toast.success(
                    `${
                      isWishlisted(item.id)
                        ? "Product removed from wishlist successfully"
                        : "Product added to wishlist successfully"
                    }`
                  );
                }}
              />

              <img
                src={item.thumbnail}
                alt={item.title}
                className="wishlist-image"
              />

              <h3 className="wishlist-name">{item.title}</h3>
              <p className="wishlist-price">₹{item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddWishList;
