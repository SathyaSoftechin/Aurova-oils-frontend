import "./Dashboard.css";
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
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { HiOutlineInbox, HiOutlineDocumentText } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const BASE_URL = "http://18.61.100.138:8080";

export default function Dashboard() {

  const [data, setData] = useState({});
  const [recentOrders, setRecentOrders] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  // 🔥 FETCH DASHBOARD DATA
  const fetchDashboard = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/admin/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await res.json();
      setData(result);

    } catch (err) {
      console.error("Dashboard error", err);
    }
  };

  // 🔥 FETCH RECENT ORDERS
  const fetchRecentOrders = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/admin/dashboard/recent-orders`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await res.json();
      setRecentOrders(result);

    } catch (err) {
      console.error("Orders error", err);
    }
  };

  const fetchMonthlySales = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/admin/dashboard/monthly-sales`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const result = await res.json();

      const formatted = result.map(item => ({
        name: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][item.month - 1],
        revenue: item.revenue
      }));

      setMonthlyData(formatted);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchRecentOrders();
    fetchMonthlySales();
  }, []);

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <div className="dashboard-sidebar">

        <h2 className="dashboard-logo">Admin</h2>

        <NavLink to="/dashboard" className="menu active">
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

        <NavLink to="/banners" className="menu">
          Banners
        </NavLink>

        <NavLink to="/coupons" className="menu">
          Coupons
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
          <input placeholder="Search here..." className="search" />

          <div className="top-icons">
            <FaBell />
            <FaUser />
            <FaSignOutAlt />
          </div>
        </div>

        {/* DASHBOARD CONTENT */}
        <div className="dashboard">

          <h1>Dashboard</h1>
          <p className="subtitle">
            Welcome back! Here's your business overview.
          </p>

          {/* CARDS */}
          <div className="cards">

            <div className="card">
              <p>Total Sales</p>
              <h2>₹{data.totalRevenue || 0}</h2>
            </div>

            <div className="card">
              <p>Total Orders</p>
              <h2>{data.totalOrders || 0}</h2>
            </div>

            <div className="card">
              <p>New Customers</p>
              <h2>{data.totalUsers || 0}</h2>
            </div>

            <div className="card">
              <p>Low Stock Alerts</p>
              <h2>{data.lowStock || 0}</h2>
            </div>

          </div>

          <div className="chart-box">
            <h3>Monthly Sales</h3>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* RECENT ORDERS TABLE */}
          <div className="orders">

            <h3>Recent Orders</h3>

            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>

              <tbody>

                {recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td>ORD-{o.id}</td>
                    <td>{o.fullName}</td>
                    <td>₹{o.totalAmount}</td>

                    <td>
                      <span className={`status ${o.status.toLowerCase()}`}>
                        {o.status}
                      </span>
                    </td>

                    <td>
                      {new Date(o.createdAt).toLocaleTimeString()}
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}