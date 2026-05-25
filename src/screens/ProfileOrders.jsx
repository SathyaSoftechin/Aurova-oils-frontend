import React, { useEffect, useState } from "react";
import "./ProfileOrders.css";
import "./footer.css";
import { NavLink, useNavigate, useLocation, Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaBell, FaUser } from "react-icons/fa";
import pic from "../images/pic.png";

const BASE_URL = "http://18.61.100.138:8080";

export default function Orders() {

  const navigate = useNavigate();
  const location = useLocation();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("ALL");

  const [showReview, setShowReview] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [ratings, setRatings] = useState({
    packagingRating: 5,
    deliveryRating: 5,
    supportRating: 5,
    overallRating: 5
  });

  const [comment, setComment] = useState("");

  const isProfileActive =
    location.pathname === "/profile" ||
    location.pathname === "/ProfileOrders" ||
    location.pathname === "/privacy" ||
    location.pathname === "/terms";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // 🔥 FETCH ORDERS
  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      const data = await res.json();
      setOrders(data);

    } catch (err) {
      console.error("Orders fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // 🔥 CANCEL ORDER
  const cancelOrder = async (orderId) => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/orders/${orderId}/cancel`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      fetchOrders(); // refresh

    } catch (err) {
      console.error("Cancel error", err);
    }
  };

  const submitReview = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          orderItemId: selectedItem.orderItemId,
          ...ratings,
          comment
        })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      alert("Review submitted!");
      setShowReview(false);

    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // 🔥 FILTER
  const filteredOrders = orders.filter(order => {
    if (activeTab === "ALL") return true;
    if (activeTab === "IN_PROGRESS") return order.status === "PENDING";
    if (activeTab === "DELIVERED") return order.status === "DELIVERED";
    if (activeTab === "CANCELED") return order.status === "CANCELLED";
  });

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Aurova Oils</h2>

        <ul className="nav-links">
          <li><NavLink to="/home">Home</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li><NavLink to="/oils">Oils</NavLink></li>
          <li><NavLink to="/benefits">Health Benefits</NavLink></li>
          <li><NavLink to="/contact">Contact Us</NavLink></li>
        </ul>

        <div className="nav-icons">
          <NavLink to="/cart" className="icon"><FaShoppingCart /></NavLink>
          <NavLink to="/wishlist" className="icon"><FaHeart /></NavLink>
          <NavLink to="/notifications" className="icon"><FaBell /></NavLink>

          <NavLink
            to="/profile"
            className={isProfileActive ? "icon active" : "icon"}
          >
            <FaUser />
          </NavLink>
        </div>
      </nav>

      {/* MAIN */}
      <div className="profile-page-main">

        {/* SIDEBAR */}
        <div className="profile-sidebar-main">
          <NavLink to="/profile" className="menu-item">My Profile</NavLink>
          <NavLink to="/ProfileOrders" className="menu-item">Orders</NavLink>
          <NavLink to="/my-reviews" className="menu-item">My Reviews</NavLink>
          <NavLink to="/privacy" className="menu-item">Privacy Policy</NavLink>
          <NavLink to="/terms" className="menu-item">Terms</NavLink>

          <button className="logout" onClick={handleLogout}>
            Log Out
          </button>
        </div>

        {/* CONTENT */}
        <div className="profile-content-main">
          <h2>My Orders</h2>

          {/* TABS */}
          <div className="order-tabs">
            <span className={activeTab === "ALL" ? "active" : ""} onClick={() => setActiveTab("ALL")}>All</span>
            <span className={activeTab === "IN_PROGRESS" ? "active" : ""} onClick={() => setActiveTab("IN_PROGRESS")}>In Progress</span>
            <span className={activeTab === "DELIVERED" ? "active" : ""} onClick={() => setActiveTab("DELIVERED")}>Delivered</span>
            <span className={activeTab === "CANCELED" ? "active" : ""} onClick={() => setActiveTab("CANCELED")}>Canceled</span>
          </div>

          {/* LOADING */}
          {loading && <p>Loading...</p>}

          {/* ORDERS */}
          {filteredOrders.map(order => (
            <div
              className="order-card"
              key={order.orderId}
              onClick={() => navigate(`/order/${order.orderId}`)}
              style={{ cursor: "pointer" }}
            >

              <div className="order-top">
                <span className="status">{order.status}</span>
                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                <span>Order ID - {order.orderId}</span>
              </div>

              {/* {order.items.map(item => (
                <div className="order-body" key={item.orderItemId}>
                  <img src={pic} alt="product" />

                  <div className="order-details">
                    <h4>{item.productName}</h4>
                    <p>Qty: {item.quantity}</p>
                    <p>₹{item.price}</p>
                  </div>
                </div>
              ))} */}
              {order.items.map(item => (
                <div className="order-body" key={item.orderItemId}>
                  <img src={pic} alt="product" />

                  <div className="order-details">
                    <h4>{item.productName}</h4>
                    <p>Qty: {item.quantity}</p>
                    <p>₹{item.price}</p>

                    {/* 🔥 REVIEW BUTTON */}
                    {order.status === "DELIVERED" && (
                      <button
                        className="review-btn"
                        onClick={(e) => {
                          e.stopPropagation(); // VERY IMPORTANT
                          setSelectedItem(item);
                          setShowReview(true);
                        }}
                      >
                        Write Review
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* CANCEL BUTTON */}
              {order.status === "PENDING" && (
                <div className="order-actions">
                  <button
                    className="cancel-btn"
                    // onClick={() => cancelOrder(order.orderId)}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                      cancelOrder(order.orderId);
                    }}
                  >
                    Cancel Order
                  </button>
                </div>
              )}

            </div>
          ))}

        </div>
      </div>
      {showReview && (
        <div className="review-modal">
          <div className="review-box">

            <h3>Write Review</h3>

            {/* ⭐ STAR FUNCTION */}
            {["packagingRating", "deliveryRating", "supportRating", "overallRating"].map(field => (
              <div key={field}>
                <p>{field.replace("Rating", "")}</p>
                {[1, 2, 3, 4, 5].map(star => (
                  <span
                    key={star}
                    style={{
                      fontSize: "22px",
                      cursor: "pointer",
                      color: star <= ratings[field] ? "gold" : "gray"
                    }}
                    onClick={() =>
                      setRatings({ ...ratings, [field]: star })
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
            ))}

            <textarea
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <div style={{ marginTop: "10px" }}>
              <button onClick={submitReview}>Submit</button>
              <button onClick={() => setShowReview(false)}>Cancel</button>
            </div>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-logo-section">
          <img src="/auro_logo.png" alt="Aurova Oils Logo" className="footer-logo" />
          <h3>Aurova Oils</h3>
          <p>
            We produce natural oils using traditional cold-pressed
            methods that preserve nutrients and flavor while ensuring
            purity.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <Link to="/home">Home</Link>
          <Link to="/oils">All Oils </Link>
          <Link to="/benefits">Health Benefits</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h4>Customer Support</h4>

          <Link to="/privacy">Privacy Policy</Link>
          <p>Terms & Conditions</p>
        </div>

        <div>
          <h4>Contact Us</h4>
          <p>Address: SAI AGRO & FOOD PRODUCTS         #72-11-12,Subbarao peta mainroad, Lala Cheruvu, Rajamahendravaram, Eastgodavari, Andhra Pradesh - 533101, INDIA</p>

          <p>Phone: +91 82356 93569</p>
          <p>Email: saiagroandfoodproducts@gmail.com</p>
        </div>

      </footer>

      <div className="copyright">
        © 2026 Aurova Oils. All rights reserved. Made with ❤️ for healthy living.
      </div>

    </div>
  );
}