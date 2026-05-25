import React from "react";
import "./Privacy.css";
import "./footer.css";
import { NavLink, useNavigate, useLocation, Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaBell, FaUser } from "react-icons/fa";

export default function Privacy() {

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ profile icon active logic
  const isProfileActive =
    location.pathname === "/profile" ||
    location.pathname === "/ProfileOrders" ||
    location.pathname === "/privacy" ||
    location.pathname === "/terms";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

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

          <NavLink to="/cart" className={({ isActive }) => isActive ? "icon active" : "icon"}>
            <FaShoppingCart />
          </NavLink>

          <NavLink to="/wishlist" className={({ isActive }) => isActive ? "icon active" : "icon"}>
            <FaHeart />
          </NavLink>

          <NavLink to="/notifications" className={({ isActive }) => isActive ? "icon active" : "icon"}>
            <FaBell />
          </NavLink>

          {/* ✅ FIXED PROFILE ICON */}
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

          <NavLink
            to="/profile"
            end
            className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}
          >
            My Profile
          </NavLink>

          <NavLink
            to="/ProfileOrders"
            className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}
          >
            Orders
          </NavLink>

          <NavLink
            to="/privacy"
            className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}
          >
            Privacy Policy
          </NavLink>

          <NavLink
            to="/terms"
            className={({ isActive }) => isActive ? "menu-item active" : "menu-item"}
          >
            Terms
          </NavLink>

          <button className="logout" onClick={handleLogout}>
            Log Out
          </button>

        </div>

        {/* CONTENT */}
        <div className="profile-content-main">
          <h2>Privacy Policy</h2>

          <p>
            <strong>Aurova Oil</strong> ("we", "our", "us") operates a mobile application
            that allows users to browse and purchase oil products. This Privacy Policy
            explains how we collect, use, and protect your information.
          </p>

          <h4>1. Information We Collect</h4>
          <p>We may collect the following types of information:</p>
          <ul className="privacy-list">
            <li>Personal Information (Name, Phone Number, Email Address)</li>
            <li>Delivery Address</li>
            <li>Order and transaction details</li>
            <li>Device information (for app performance and analytics)</li>
          </ul>

          <h4>2. How We Use Your Information</h4>
          <ul className="privacy-list">
            <li>Process and deliver your orders</li>
            <li>Provide customer support</li>
            <li>Improve app performance and user experience</li>
            <li>Send order updates and important notifications</li>
          </ul>
          <p><strong>We do not sell your personal information to third parties.</strong></p>

          <h4>3. Data Sharing</h4>
          <ul className="privacy-list">
            <li>Delivery partners (to fulfill orders)</li>
            <li>Payment providers (for secure transactions)</li>
          </ul>
          <p>All third parties are required to protect your data.</p>

          <h4>4. Data Security</h4>
          <p>
            We take appropriate security measures to protect your data from unauthorized
            access, loss, or misuse.
          </p>

          <h4>5. Data Retention</h4>
          <p>We retain your data only as long as necessary to:</p>
          <ul className="privacy-list">
            <li>Complete your orders</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h4>6. Your Rights</h4>
          <ul className="privacy-list">
            <li>Access your data</li>
            <li>Request correction of your data</li>
            <li>Request deletion of your account</li>
          </ul>

          <h4>7. Account Deletion Policy</h4>
          <p>Users can request account deletion in the following ways:</p>
          <ul className="privacy-list">
            <li>Inside the app (if feature available)</li>
            <li>By contacting us at: saiagroandfoodproducts@gmail.com</li>
          </ul>
          <p>
            Upon receiving a deletion request:
          </p>
          <ul className="privacy-list">
            <li>Your account and personal data will be deleted within 7 business days</li>
            <li>Some data (like transaction records) may be retained for legal or financial compliance</li>
          </ul>

          <h4>8. Children’s Privacy</h4>
          <p>
            Our app is not intended for children under 13. We do not knowingly collect data from children.
          </p>

          <h4>9. Changes to This Policy</h4>
          <p>
            We may update this Privacy Policy from time to time. Users will be notified of significant changes.
          </p>

          <h4>10. Contact Us</h4>
          <p>Email: saiagroandfoodproducts@gmail.com</p>
          <p>Phone: +91 82356 93569</p>

          <p>
            By using Aurova Oil, you agree to this Privacy Policy.
          </p>
        </div>
      </div>
      {/* FOOTER */}

      <footer className="footer">

        {/* <div>
<h3>Aurova Oils</h3>
<p>
We produce natural oils using traditional cold-pressed
methods that preserve nutrients and flavor while ensuring
purity.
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
          <Link to="/benefits"><p>Health Benefits</p></Link>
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