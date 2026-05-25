import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./OrderDetails.css";

const BASE_URL = "http://18.61.100.138:8080";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  const fetchOrder = async () => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/orders/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await res.json();
      setOrder(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, []);

  if (!order) return <p>Loading...</p>;

  return (
    <div className="order-details-page">
      <h2>Order Details</h2>

      <div className="order-summary-card">
        <div className="order-row">
          <span>Order ID</span>
          <b>{order.orderId}</b>
        </div>

        <div className="order-row">
          <span>Status</span>
          <b className={`status ${order.status.toLowerCase()}`}>
            {order.status}
          </b>
        </div>

        <div className="order-row">
          <span>Date</span>
          <b>{new Date(order.createdAt).toLocaleString()}</b>
        </div>

        <div className="order-row">
          <span>Delivery Address</span>
          <b>{order.address?.address}</b>
        </div>
      </div>

      <h3>Items</h3>

      <div className="items-container">
        {order.items.map(item => (
          <div className="item-card" key={item.orderItemId}>
            <img src="/placeholder.png" alt="product" />

            <div className="item-info">
              <h4>{item.productName}</h4>
              <p>Qty: {item.quantity}</p>
              <p>Price: ₹{item.price}</p>
            </div>

            <div className="item-total">
              ₹{item.total}
            </div>
          </div>
        ))}
      </div>

      <div className="total-box">
        Total Amount: ₹{order.totalAmount}
      </div>
    </div>
  );
}