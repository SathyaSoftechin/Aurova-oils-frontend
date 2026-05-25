import "./Notifications.css";
import "./footer.css";
import { useEffect, useState } from "react";
import { FaShoppingCart, FaHeart, FaBell, FaUser, FaTruck } from "react-icons/fa";
import { NavLink, Link, useNavigate } from "react-router-dom";

const BASE_URL = "http://18.61.100.138:8080";

export default function Notifications() {

  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ FETCH NOTIFICATIONS
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${BASE_URL}/api/notifications`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        console.log("Notifications:", data);

        setNotifications(Array.isArray(data) ? data : []);

      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  // ✅ MARK AS READ
  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`${BASE_URL}/api/notifications/${id}/read`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // ✅ UPDATE UI
      setNotifications((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isRead: true } : item
        )
      );

    } catch (error) {
      console.error("Mark read error:", error);
    }
  };

  // 🔴 LOGOUT
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // 🔔 UNREAD COUNT
  const unreadCount = notifications.filter(n => !n.isRead).length;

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

          <NavLink to="/cart" className="icon">
            <FaShoppingCart />
          </NavLink>

          <NavLink to="/wishlist" className="icon">
            <FaHeart />
          </NavLink>

          {/* 🔔 NOTIFICATION ICON WITH COUNT */}
          <NavLink to="/notifications" className="icon active">
            <FaBell />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </NavLink>

          <NavLink to="/profile" className="icon">
            <FaUser />
          </NavLink>

        </div>

      </nav>

      {/* PAGE */}
      <section className="notification-page">

        <h1>Notifications</h1>

        {loading ? (
          <p className="sub">Loading notifications...</p>
        ) : notifications.length === 0 ? (
          <p className="sub">No notifications available</p>
        ) : (
          <p className="sub">
            You have {notifications.length} notifications
          </p>
        )}

        {/* ✅ NOTIFICATION LIST */}
        {notifications.map((item) => (

          <div
            key={item.id}
            className={`notification-box ${!item.isRead ? "unread" : ""}`}
            onClick={() => markAsRead(item.id)}
          >

            <div className="notification-left">

              {/* ICON */}
              <FaTruck className="truck-icon" />

              <p>{item.message}</p>

            </div>

            <span className="date">
              {new Date(item.createdAt).toLocaleString()}
            </span>

          </div>

        ))}

      </section>

      {/* FOOTER */}
      <footer className="footer">

        {/* <div>
          <h3>Aurova Oils</h3>
          <p>
            We produce natural oils using traditional cold-pressed methods
            that preserve nutrients and flavor while ensuring purity.
          </p>
        </div> */}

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
        © 2026 Aurova Oils. All rights reserved.
      </div>

    </div>
  );
}