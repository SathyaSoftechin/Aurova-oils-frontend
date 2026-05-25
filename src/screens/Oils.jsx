import "./Oils.css";
import "./footer.css";
import {
  FaShoppingCart,
  FaHeart,
  FaBell,
  FaUser
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import oil from "../images/oil.png";

const BASE_URL = "http://18.61.100.138:8080";

export default function Oils() {

  const [favorites, setFavorites] = useState({});
  const [cart, setCart] = useState([]);
  const [selectedVariants, setSelectedVariants] = useState({});

  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");


  useEffect(() => {
    axios.get("http://18.61.100.138:8080/api/products")
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : [];

        setProducts(data);
        setAllProducts(data);
      })
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    if (allProducts.length > 0) {
      const uniqueCategories = [
        ...new Set(
          allProducts.map(item => item.category?.toLowerCase())
        )
      ];
      setCategories(uniqueCategories);
    }
  }, [allProducts]);

  useEffect(() => {
    let filtered = allProducts;

    // CATEGORY BUTTON FILTER
    if (filter !== "all") {
      filtered = filtered.filter(
        item =>
          item.category &&
          item.category.toLowerCase() === filter.toLowerCase()
      );
    }

    // 🔍 SEARCH FILTER (NAME + CATEGORY)
    if (search.trim() !== "") {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.category &&
          item.category.toLowerCase().includes(search.toLowerCase()))
      );
    }

    setProducts(filtered);

  }, [filter, search, allProducts]);

  // ❤️ WISHLIST
  const toggleFavorite = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      const selectedVariant = selectedVariants[productId];

      if (!selectedVariant) {
        alert("Please select size ⚠️");
        return;
      }

      const key = `${productId}-${selectedVariant.size}`;

      if (favorites[key]) {
        // REMOVE
        await fetch(`${BASE_URL}/api/wishlist/${favorites[key]}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const updated = { ...favorites };
        delete updated[key];
        setFavorites(updated);

      } else {
        // ADD
        const res = await fetch(
          `${BASE_URL}/api/wishlist/${productId}?size=${selectedVariant.size}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        const addedItem = data.products.find(
          p => p.productId === productId && p.size === selectedVariant.size
        );

        setFavorites({
          ...favorites,
          [key]: addedItem.itemId
        });
      }

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  // 🛒 CART
  const toggleCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      const selectedVariant = selectedVariants[productId];

      if (!selectedVariant) {
        alert("Please select size ⚠️");
        return;
      }

      const response = await fetch(`${BASE_URL}/api/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          productId,
          quantity: 1,
          size: selectedVariant.size
        })
      });

      if (!response.ok) throw new Error();

      alert("Added to cart ✅");

    } catch (error) {
      console.error(error);
      alert("Failed to add to cart ❌");
    }
  };

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Aurova Oils</h2>

        <ul className="nav-links">
          <li><NavLink to="/home">Home</NavLink></li>
          <li><NavLink to="/about">About Us</NavLink></li>
          <li><NavLink to="/oils">Oils</NavLink></li>
          <li><NavLink to="/benefits">Health Benefits</NavLink></li>
          <li><NavLink to="/contact">Contact Us</NavLink></li>
        </ul>

        <div className="nav-icons">
          <NavLink to="/cart"><FaShoppingCart /></NavLink>
          <NavLink to="/wishlist"><FaHeart /></NavLink>
          <NavLink to="/notifications"><FaBell /></NavLink>
          <NavLink to="/profile"><FaUser /></NavLink>
        </div>
      </nav>

      {/* HEADER */}
      <section className="oil-header">
        <h1>Our <span>Oil Collection</span></h1>
        <p>Browse our premium oils.</p>

        <div className="filters">
          <button
            className={filter === "all" ? "active-btn" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          {categories.map((cat, index) => (
            <button
              key={index}
              className={filter === cat ? "active-btn" : ""}
              onClick={() => setFilter(cat)}
            >
              {cat.toUpperCase()}
            </button>
          ))}

          <input
            type="text"
            placeholder="Search oils by name..."
            className="search-bar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="oil-grid">

        {products.length === 0 ? (
          <p className="no-products">❌ Product not found</p>
        ) : (
          products.map((item) => {

            let variants = [];

            try {
              const parsed = JSON.parse(item.variants || "[]");
              variants = Array.isArray(parsed) ? parsed : [];
            } catch {
              variants = [];
            }

            const selectedVariant = selectedVariants[item.productId];

            const key = selectedVariant
              ? `${item.productId}-${selectedVariant.size}`
              : null;

            const isFavorite = key && favorites[key];

            return (
              <div className="oil-card" key={item.productId}>

                {/* ❤️ WISHLIST */}
                <div
                  className={`wishlist ${isFavorite ? "active" : ""}`}
                  onClick={() => toggleFavorite(item.productId)}
                >
                  <FaHeart />
                </div>

                {/* IMAGE */}
                <img
                  src={
                    item.imageUrl
                      ? `http://18.61.100.138:8080${item.imageUrl}`
                      : oil
                  }
                  alt={item.name}
                />

                <div className="oil-content">

                  <div className="oil-title">
                    <h3>{item.name}</h3>
                    <span>
                      ₹{selectedVariant ? selectedVariant.price : item.price}
                    </span>
                  </div>

                  <p>{item.description}</p>

                  {/* 🔥 DROPDOWN */}
                  <select
                    className={`variant-dropdown ${!selectedVariant ? "error" : ""
                      }`}
                    value={selectedVariant?.size || ""}
                    onChange={(e) => {
                      const selected = variants.find(
                        v => v.size === e.target.value
                      );

                      setSelectedVariants({
                        ...selectedVariants,
                        [item.productId]: selected
                      });
                    }}
                  >
                    <option value="">Select Size</option>
                    {(variants || []).map((v, i) => (
                      <option key={i} value={v.size}>
                        {v.size} - ₹{v.price}
                      </option>
                    ))}
                  </select>

                  {/* 🛒 CART */}
                  <button
                    className={`cart-btn ${cart.includes(item.productId) ? "added" : ""}`}
                    onClick={() => toggleCart(item.productId)}
                  >
                    <FaShoppingCart />
                    {cart.includes(item.productId)
                      ? " Remove Cart"
                      : " Add to Cart"}
                  </button>

                  <NavLink
                    to={`/products/${item.productId}`}
                    className="details"
                  >
                    View Details
                  </NavLink>

                </div>
              </div>
            );
          })
        )}

      </section>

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

          <Link to="/privacy"> <Link to="/privacy">Privacy Policy</Link></Link>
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