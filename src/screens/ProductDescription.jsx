import React, { useState, useEffect } from "react";
import "./ProductDescription.css";
import "./footer.css";
import { NavLink, useParams, Link } from "react-router-dom";
import {
  FaShoppingCart,
  FaHeart,
  FaBell,
  FaUser,
  FaStar,
  FaMinus,
  FaPlus
} from "react-icons/fa";

import thumb from "../images/oil-thumb.png";


export default function ProductDescription() {

  const { productId } = useParams();

  const BASE_URL = "http://18.61.100.138:8080";

  const [product, setProduct] = useState(null);

  const [qty, setQty] = useState(1)
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const relatedProducts = [];
  const [openSection, setOpenSection] = useState(null);

  const safeParseJSON = (value) => {
    try {
      if (!value) return {};
      return typeof value === "string" ? JSON.parse(value) : value;
    } catch {
      return {};
    }
  };

  const nutrients = safeParseJSON(product?.nutrients);
  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  // const safeParseJSON = (value) => {
  //   try {
  //     if (!value) return [];
  //     const parsed = typeof value === "string" ? JSON.parse(value) : value;
  //     return parsed || [];
  //   } catch {
  //     return [];
  //   }
  // };



  // const variants = safeParseJSON(product.variants);
  const variants = safeParseJSON(product?.variants);



  useEffect(() => {

    fetch(`${BASE_URL}/api/products/${productId}`)
      .then(res => res.json())
      .then(data => {
        console.log("Product:", data)
        setProduct(data)
      })
      .catch(err => console.log(err))

  }, [productId])

  const increase = () => {
    setQty(qty + 1)
  }

  const decrease = () => {
    if (qty > 1) {
      setQty(qty - 1)
    }
  }
  const addToCartAPI = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first ❗");
        return;
      }

      if (variants.length > 0 && !selectedVariant) {
        alert("Please select size ❗");
        return;
      }

      const response = await fetch(`${BASE_URL}/api/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId,
          quantity: qty,
          size: selectedVariant?.size || null
        }),
      });

      if (!response.ok) throw new Error();

      alert("Added to cart ✅");

    } catch (error) {
      console.error(error);
      alert("Failed ❌");
    }
  };

  const toggleFavorite = (id) => {

    if (favorites.includes(id)) {
      setFavorites(favorites.filter(item => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }

  };

  const toggleCart = (id) => {

    if (cart.includes(id)) {
      setCart(cart.filter(item => item !== id));
    } else {
      setCart([...cart, id]);
    }

  };

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>
  }


  return (

    <div>

      {/* NAVBAR */}

      <nav className="navbar">

        <h2 className="logo">Aurova Oils</h2>

        <ul className="nav-links">

          <li>
            <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
              About Us
            </NavLink>
          </li>

          <li>
            <NavLink to="/oils" className={({ isActive }) => isActive ? "active" : ""}>
              Oils
            </NavLink>
          </li>

          <li>
            <NavLink to="/benefits" className={({ isActive }) => isActive ? "active" : ""}>
              Health Benefits
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
              Contact Us
            </NavLink>
          </li>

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

      <div className="product-page">

        {/* PRODUCT SECTION */}

        <div className="product-container">

          {/* LEFT SIDE */}

          <div className="product-images">

            {/* <img 
src={`${BASE_URL}${product.imageUrl}`} 
className="main-image"
/> */}

            <img
              src={`${BASE_URL}${product.imageUrl}`}
              alt={product.name}
              className="main-image"
            />

            <div className="thumbnail-row">
              <img src={thumb} />
              <img src={thumb} />
              <img src={thumb} />
              <img src={thumb} />
            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="product-info">

            <h1>{product.name}</h1>

            <h2>
              ₹{selectedVariant?.price || product.price}
            </h2>

            <div className="rating">

              <div className="rating-box">
                <FaStar /> 4.6
              </div>

              <span>422 Verified reviews</span>

            </div>

            <h3>Size:</h3>

            {variants.length > 0 && (
              <select
                value={selectedVariant?.size || ""}
                onChange={(e) => {
                  const selected = variants.find(v => v.size === e.target.value);
                  setSelectedVariant(selected);
                }}
              >
                <option value="">Select Size</option>
                {variants.map((v, i) => (
                  <option key={i} value={v.size}>
                    {v.size} - ₹{v.price}
                  </option>
                ))}


              </select>
            )}
            {/* <input
  type="number"
  value={qty}
  min="1"
  onChange={(e) => setQty(Number(e.target.value))}
/> */}

            {/* QUANTITY */}

            <div className="cart-row">

              <div className="qty-box">

                <button onClick={decrease}>
                  <FaMinus />
                </button>

                <span>{qty}</span>

                <button onClick={increase}>
                  <FaPlus />
                </button>

              </div>

              <button className="cart-btn" onClick={() => addToCartAPI(product.productId)}>

                <FaShoppingCart /> Add to Cart
              </button>



            </div>

            <div className="nutrition-box">

              <h3>Nutritional Information (Aproximate Value per 100g.)</h3>

              {nutrients && Object.entries(nutrients).map(([key, value]) => (
                <div className="nutrition-row" key={key}>
                  <span>{key}</span>
                  <span>{value}</span>
                </div>
              ))}

            </div>

            {/* DESCRIPTION */}

            <div className="accordion">

              {/* DESCRIPTION */}
              <div className="accordion-item" onClick={() => toggleSection("desc")}>
                <div className="accordion-title">
                  Description
                </div>
                {openSection === "desc" && (
                  <div className="accordion-content">
                    {product.description}
                  </div>
                )}
              </div>

              {/* BENEFITS */}
              <div className="accordion-item" onClick={() => toggleSection("benefits")}>
                <div className="accordion-title">
                  Benefits
                </div>
                {openSection === "benefits" && (
                  <div className="accordion-content">
                    {product.benefits}
                  </div>
                )}
              </div>

              {/* USAGE */}
              <div className="accordion-item" onClick={() => toggleSection("usage")}>
                <div className="accordion-title">
                  Usage
                </div>
                {openSection === "usage" && (
                  <div className="accordion-content">
                    {product.usage}
                  </div>
                )}
              </div>

              {/* INGREDIENTS */}
              <div className="accordion-item" onClick={() => toggleSection("ingredients")}>
                <div className="accordion-title">
                  Ingredients
                </div>
                {openSection === "ingredients" && (
                  <div className="accordion-content">
                    {product.ingredients}
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* CUSTOMER REVIEWS */}

        <div className="reviews-section">

          <h2>What Our Customers Say</h2>

          <div className="review-grid">

            <div className="review-card">
              <img src="https://randomuser.me/api/portraits/women/1.jpg" />
              <h4>Vedika</h4>
              <p>
                Best groundnut oil I have ever used. Natural taste and aroma reminds
                me of my grandmother's cooking!
              </p>

              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>

            <div className="review-card">
              <img src="https://randomuser.me/api/portraits/women/2.jpg" />
              <h4>Vedika</h4>
              <p>
                Best groundnut oil I have ever used. Natural taste and aroma reminds
                me of my grandmother's cooking!
              </p>

              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>

            <div className="review-card">
              <img src="https://randomuser.me/api/portraits/women/3.jpg" />
              <h4>Vedika</h4>
              <p>
                Best groundnut oil I have ever used. Natural taste and aroma reminds
                me of my grandmother's cooking!
              </p>

              <div className="stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>

          </div>

        </div>

        {/* RELATED PRODUCTS */}

        <section className="products">

          <p className="collection">Our Collection</p>

          <h2 className="product-title">
            Featured <span>Premium Oils</span>
          </h2>

          <div className="product-grid">

            {relatedProducts.map((item) => (

              <div className="card" key={item.id}>

                <div
                  className={`wishlist ${favorites.includes(item.id) ? "active" : ""}`}
                  onClick={() => toggleFavorite(item.id)}
                >
                  <FaHeart />
                </div>

                <div className="card-img">
                  <img src={item.img} alt={item.name} />
                </div>

                <div className="card-info">

                  <div className="title-row">
                    <h3>{item.name}</h3>
                    <span className="price">{item.price}</span>
                  </div>

                  <p>{item.desc}</p>

                  <button
                    className={`btn-cart ${cart.includes(item.id) ? "added" : ""}`}
                    onClick={() => toggleCart(item.id)}
                  >
                    <FaShoppingCart />
                    {cart.includes(item.id) ? " Remove Cart" : " Add to Cart"}
                  </button>

                  <a className="details">View Details</a>

                </div>

              </div>

            ))}

          </div>

        </section>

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
          © 2026 Aurova Oils. All rights reserved.
        </div>

      </div>

    </div>

  )

}