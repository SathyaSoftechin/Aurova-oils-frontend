import "./Customers.css";
import {
  FaBell,
  FaUser,
  FaSignOutAlt,
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaCog,
  FaClipboardList
} from "react-icons/fa";
import { HiOutlineInbox, HiOutlineDocumentText } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const BASE_URL = "http://18.61.100.138:8080";

export default function Customers() {

  // 🔥 STATE (instead of static array)
  const [customers, setCustomers] = useState([]);

  // 🔥 FETCH CUSTOMERS FROM BACKEND
  const fetchCustomers = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/admin/dashboard/customers`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setCustomers(data);

    } catch (err) {
      console.error("Customers error", err);
    }
  };

  // 🔥 CALL API
  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <div className="dashboard-sidebar">

        <h2 className="logo">Admin</h2>

        <NavLink to="/dashboard" className="menu">
          <FaClipboardList /> Dashboard
        </NavLink>

        <NavLink to="/products" className="menu">
          <FaBox /> Products
        </NavLink>

        <NavLink to="/dashboardorders" className="menu">
          <FaShoppingCart /> Orders
        </NavLink>

        <NavLink to="/customers" className="menu active">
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
        <div className="customers-page">

          <div className="header">
            <div>
              <h1>Customers</h1>
              <p>Here you're able to see the Customers details</p>
            </div>

            <input type="text" placeholder="Enter date" />
          </div>

          {/* TABLE */}
          <table className="customers-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Customer Name</th>
                <th>E-mail ID</th>
                <th>Mobile Number</th>
                <th>Orders</th>
              </tr>
            </thead>

            <tbody>

              {customers.length === 0 ? (
                <tr>
                  <td colSpan="5">No customers found</td>
                </tr>
              ) : (
                customers.map((c, i) => (
                  <tr key={i}>
                    <td>
                      {c.date ? new Date(c.date).toLocaleDateString() : "-"}
                    </td>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.mobile}</td>
                    <td>{c.orders || 0}</td>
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