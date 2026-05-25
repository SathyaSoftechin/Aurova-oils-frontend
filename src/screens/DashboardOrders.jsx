import "./DashboardOrders.css";
import {
  FaBell,
  FaUser,
  FaSignOutAlt,
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaCog,
  FaClipboardList,
  FaCheckCircle
} from "react-icons/fa";
import { HiOutlineInbox, HiOutlineDocumentText } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const BASE_URL = "http://18.61.100.138:8080";

export default function Orders() {

  const [orders, setOrders] = useState([]);

  // ✅ FETCH ORDERS
  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/admin/orders`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setOrders(data);

    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ UPDATE STATUS
  const updateStatus = async (orderId, status) => {
    const token = localStorage.getItem("token");

    try {
      await fetch(
        `${BASE_URL}/api/admin/orders/${orderId}/status?status=${status}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchOrders(); // refresh

    } catch (err) {
      console.error("Status update failed", err);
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

        <NavLink to="/dashboardorders" className="menu active">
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
          <input placeholder="Search here..." className="search" />

          <div className="top-icons">
            <FaBell />
            <FaUser />
            <FaSignOutAlt />
          </div>
        </div>

        {/* ORDERS PAGE */}
        <div className="orders-page">

          <div className="orders-header">
            <div>
              <h1>Orders</h1>
              <p>Here you're able to see the Orders</p>
            </div>
          </div>

          {/* TABLE */}
          <table className="orders-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Order ID</th>
                <th>Delivery Address</th>
                <th>Products</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {orders.map((o) => (
                <tr key={o.orderId}>

                  {/* DATE */}
                  <td>
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>

                  {/* ORDER ID */}
                  <td>ORD-{o.orderId}</td>

                  {/* CUSTOMER */}
                  <td>
                    <strong>{o.address.fullName || "N/A"}</strong><br />
                    {o.address.address || "No address"}<br />
                    {o.address.pincode || ""}<br />
                    📞 {o.address.mobile || ""}
                  </td>

                  {/* PRODUCTS */}
                  <td>
                    {o.items.map(item => (
                      <div key={item.orderItemId}>
                        {item.productName} (x{item.quantity})
                      </div>
                    ))}
                  </td>

                  {/* TOTAL */}
                  <td>₹{o.totalAmount}</td>

                  {/* STATUS */}
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) =>
                        updateStatus(o.orderId, e.target.value)
                      }
                      className={`status ${o.status.toLowerCase()}`}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}