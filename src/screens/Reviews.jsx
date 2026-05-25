import "./Reviews.css";
import {
  FaBell,
  FaUser,
  FaSignOutAlt,
  FaStar,
  FaClipboardList,
  FaBox,
  FaShoppingCart,
  FaUsers,
  FaCog
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { HiOutlineInbox, HiOutlineDocumentText } from "react-icons/hi";
import { useEffect, useState } from "react";

export default function Reviews() {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  //  Fetch reviews
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const token = localStorage.getItem("token");
    setLoading(true);

    try {
      const res = await fetch("http://18.61.100.138:8080/api/reviews/admin", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      const data = await res.json();
      setReviews(data);

    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  //  Delete review
  const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`http://18.61.100.138:8080/api/reviews/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (res.ok) {
        alert("Deleted successfully");
        fetchReviews();
      } else {
        const msg = await res.text();
        alert(msg);
      }

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <div className="dashboard-sidebar">

        <h2 className="dashboard-logo">Admin</h2>

        <NavLink to="/dashboard" className="menu">
          <FaClipboardList /> Dashboard
        </NavLink>

        <NavLink to="/products" className="menu">
          <FaBox /> Products
        </NavLink>

        <NavLink to="/dashboardorders" className="menu">
          <FaShoppingCart /> Orders
        </NavLink>

        <NavLink to="/customers" className="menu">
          <FaUsers /> Customers
        </NavLink>

        <NavLink to="/reviews" className="menu">
          <HiOutlineInbox /> Reviews
        </NavLink>

        <NavLink to="/content" className="menu">
          <HiOutlineDocumentText /> Content management
        </NavLink>

        <NavLink to="/settings" className="menu">
          <FaCog /> Settings
        </NavLink>

      </div>

      {/* RIGHT */}
      <div className="dashboard-right">

        {/* TOPBAR */}
        <div className="topbar">
          <input placeholder="Search here...................." className="search" />

          <div className="top-icons">
            <FaBell />
            <FaUser />
            <FaSignOutAlt />
          </div>
        </div>

        {/* PAGE */}
        <div className="reviews-page">

          <div className="header">
            <div>
              <h1>Reviews</h1>
              <p>Here you're able to see the reviews of the customers</p>
            </div>

            <input type="text" placeholder="Enter date" />
          </div>

          {loading && <p style={{ padding: "10px" }}>Loading reviews...</p>}

          {/* TABLE */}
          <table className="reviews-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Packaging</th>
                <th>Delivery</th>
                <th>Support</th>
                <th>Overall</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {reviews.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: "center" }}>
                    No reviews found
                  </td>
                </tr>
              ) : (
                reviews.map((r) => (
                  <tr key={r.id}>
                    <td>{r.userName}</td>
                    <td>{r.productName}</td>

                    <td>{"⭐".repeat(r.packagingRating)}</td>
                    <td>{"⭐".repeat(r.deliveryRating)}</td>
                    <td>{"⭐".repeat(r.supportRating)}</td>
                    <td><b>{"⭐".repeat(r.overallRating)}</b></td>

                    <td>{r.comment}</td>

                    <td>
                      {r.createdAt
                        ? new Date(r.createdAt).toLocaleDateString()
                        : "-"}
                    </td>

                    <td
                      className="delete-btn"
                      onClick={() => deleteReview(r.id)}
                      style={{ cursor: "pointer" }}
                    >
                      Delete
                    </td>
                  </tr>
                ))
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}