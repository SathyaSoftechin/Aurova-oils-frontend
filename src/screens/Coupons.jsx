import { useState, useEffect } from "react";
import "./Coupons.css";

const BASE_URL = "http://18.61.100.138:8080";

export default function Coupons() {

  const [coupons, setCoupons] = useState([]);

  const [form, setForm] = useState({
    code: "",
    discount: "",
    percentage: true,
    expiryDate: "",
    active: true
  });

  // 🔥 FETCH ALL COUPONS
  const fetchCoupons = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/api/admin/coupons`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    setCoupons(data);
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  // 🔥 HANDLE INPUT
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // 🔥 CREATE COUPON
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/api/admin/coupons`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });

    if (!res.ok) {
      alert("Failed to create coupon ❌");
      return;
    }

    alert("Coupon created ✅");

    setForm({
      code: "",
      discount: "",
      percentage: true,
      expiryDate: "",
      active: true
    });

    fetchCoupons();
  };

  // 🔥 DELETE
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");

    if (!window.confirm("Delete this coupon?")) return;

    const res = await fetch(`${BASE_URL}/api/admin/coupons/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) {
      alert("Delete failed ❌");
      return;
    }

    fetchCoupons();
  };

  return (
    <div className="coupon-page">

      {/* FORM */}
      <div className="coupon-form">
        <h2>Add Coupon</h2>

        <form onSubmit={handleSubmit}>
          <input name="code" placeholder="Code (SAVE10)" value={form.code} onChange={handleChange} />

          <input name="discount" type="number" placeholder="Discount" value={form.discount} onChange={handleChange} />

          <label>
            <input type="checkbox" name="percentage" checked={form.percentage} onChange={handleChange} />
            Percentage
          </label>

          <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} />

          <label>
            <input type="checkbox" name="active" checked={form.active} onChange={handleChange} />
            Active
          </label>

          <button type="submit">Create</button>
        </form>
      </div>

      {/* LIST */}
      <h2>All Coupons</h2>

      <div className="coupon-grid">
        {coupons.map(c => (
          <div className="coupon-card" key={c.id}>
            <h3>{c.code}</h3>

            <p>
              {c.percentage
                ? `${c.discount}% OFF`
                : `₹${c.discount} OFF`}
            </p>

            <p>Expiry: {c.expiryDate}</p>

            <p>Status: {c.active ? "Active ✅" : "Inactive ❌"}</p>

            <button onClick={() => handleDelete(c.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}