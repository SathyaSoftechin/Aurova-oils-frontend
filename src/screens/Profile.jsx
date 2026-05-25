import React, { useEffect, useState } from "react";
import "./Profile.css";
import "./footer.css";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaBell, FaUser } from "react-icons/fa";

export default function Profile() {

  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    mobile: "",
    oldPassword: "",
    newPassword: ""
  });

  const [loading, setLoading] = useState(false);

  // 🔴 LOGOUT
  const handleLogout = () => {
    localStorage.clear();
    navigate("/home");
  };

  // 🟢 GET PROFILE DATA
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/");
          return;
        }

        const response = await fetch("http://18.61.100.138:8080/api/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        });

        if (response.status === 401) {
          localStorage.clear();
          navigate("/");
          return;
        }

        const data = await response.json();

        setProfile(prev => ({
          ...prev,
          fullName: data.fullName || data.name || "",
          email: data.email || "",
          mobile: data.mobile || ""
        }));

      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    fetchProfile();
  }, [navigate]);

  // 🔵 HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // 🟡 UPDATE PROFILE API
  const handleUpdateProfile = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch("http://18.61.100.138:8080/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          fullName: profile.fullName,
          email: profile.email,
          mobile: profile.mobile
        })
      });

      if (response.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.clear();
        navigate("/");
        return;
      }

      await response.json();

      alert("Profile Updated Successfully ✅");

    } catch (error) {
      console.error("Update error:", error);
      alert("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  // 🔴 CHANGE PASSWORD API
  const handleChangePassword = async () => {
    if (!profile.oldPassword || !profile.newPassword) {
      alert("Please fill all password fields");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch("http://18.61.100.138:8080/api/profile/password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          oldPassword: profile.oldPassword,
          newPassword: profile.newPassword
        })
      });

      if (response.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.clear();
        navigate("/");
        return;
      }

      await response.text();

      alert("Password Updated Successfully 🔐");

      // clear password fields
      setProfile(prev => ({
        ...prev,
        oldPassword: "",
        newPassword: ""
      }));

    } catch (error) {
      console.error("Password update error:", error);
      alert("Password update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      {/* 🔥 NAVBAR */}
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

          <NavLink to="/profile" className={({ isActive }) => isActive ? "icon active" : "icon"}>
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
          <NavLink to="/privacy" className="menu-item">Privacy Policy</NavLink>
          <NavLink to="/terms" className="menu-item">Terms</NavLink>

          <button className="logout" onClick={handleLogout}>
            Log Out
          </button>
        </div>

        {/* CONTENT */}
        <div className="profile-content-main">

          <h2>Profile Information</h2>

          <input
            name="fullName"
            placeholder="Full Name"
            value={profile.fullName}
            onChange={handleChange}
            disabled={loading}
          />

          <div className="row">
            <input
              name="email"
              placeholder="Email"
              value={profile.email}
              onChange={handleChange}
              disabled={loading}
            />

            <input
              name="mobile"
              placeholder="Mobile"
              value={profile.mobile}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <button
            className="update-btn"
            onClick={handleUpdateProfile}
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>

          {/* 🔴 CHANGE PASSWORD SECTION */}
          <h3 style={{ marginTop: "30px" }}>Change Password</h3>

          <div className="row">
            <input
              type="password"
              name="oldPassword"
              placeholder="Old Password"
              value={profile.oldPassword}
              onChange={handleChange}
            />

            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={profile.newPassword}
              onChange={handleChange}
            />
          </div>

          <button
            className="update-btn"
            onClick={handleChangePassword}
            disabled={loading}
          >
            {loading ? "Updating..." : "Change Password"}
          </button>

        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        {/* <div>
          <h3>Aurova Oils</h3>
          <p>
            We produce natural oils using traditional cold-pressed
            methods that preserve nutrients and flavor while ensuring purity.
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
          <Link to="/privacy"><Link to="/privacy">Privacy Policy</Link></Link>
          <Link to="/terms"><p>Terms & Conditions</p></Link>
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