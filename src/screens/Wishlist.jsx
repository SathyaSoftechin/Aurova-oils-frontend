import "./Wishlist.css";
import "./footer.css";
import { useState, useEffect } from "react";
import {
  FaShoppingCart,
  FaHeart,
  FaBell,
  FaUser,
  FaMinus,
  FaPlus,
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import pic from "../images/pic.png";

const BASE_URL = "http://18.61.100.138:8080";

export default function Wishlist() {

  const [wishlist, setWishlist] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const fetchCounts = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      // CART
      const cartRes = await fetch(`${BASE_URL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (cartRes.ok) {
        const cartData = await cartRes.json();
        setCartCount(cartData.items?.length || 0);
      }

      // WISHLIST
      const wishRes = await fetch(`${BASE_URL}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (wishRes.ok) {
        const wishData = await wishRes.json();
        setWishlistCount(wishData.products?.length || 0);
      }

    } catch (err) {
      console.error("Error fetching counts:", err);
    }
  };

  useEffect(() => {
    fetchCounts();
  }, []);

  // ✅ FETCH WISHLIST
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${BASE_URL}/api/wishlist`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) throw new Error("Failed to fetch wishlist");

        const data = await res.json();
        console.log("Wishlist:", data);

        const updatedData = data.products.map(item => ({
          ...item,
          qty: item.qty || 1,
          itemId: item.itemId
        }));

        setWishlist(updatedData);

      } catch (err) {
        console.log(err);
      }
    };

    fetchWishlist();
  }, []);

  const clearWishlist = async () => {
    const confirmClear = window.confirm("Clear entire wishlist?");

    if (!confirmClear) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/wishlist/clear`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        alert("Failed ❌");
        return;
      }

      setWishlist([]);
      alert("Wishlist cleared ❤️");

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ REMOVE ITEM FROM WISHLIST
  const removeItem = async (itemId) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`${BASE_URL}/api/wishlist/${itemId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // setWishlist(wishlist.filter(item => itemId !== itemId));
      setWishlist(prev => prev.filter(item => item.itemId !== itemId));
      fetchCounts();

      console.log("Item removed");
      alert("Item removed");

    } catch (error) {
      console.error("Remove error:", error);
    }
  };


  const moveToCart = async (item) => {
    try {
      const token = localStorage.getItem("token");

      // 👉 ADD TO CART
      const cartRes = await fetch(`${BASE_URL}/api/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: item.productId,
          quantity: item.qty,
          size: item.size
        }),
      });

      if (!cartRes.ok) {
        const errText = await cartRes.text();
        throw new Error("Cart API failed: " + errText);
      }

      // 👉 REMOVE FROM WISHLIST
      const wishRes = await fetch(`${BASE_URL}/api/wishlist/${item.itemId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!wishRes.ok) {
        const errText = await wishRes.text();
        throw new Error("Wishlist remove failed: " + errText);
      }

      // 👉 UPDATE UI
      setWishlist(prev => prev.filter(i => i.itemId !== item.itemId));
      fetchCounts();

      // 👉 refresh counts (await!)


      alert("Moved to cart ✅");
      // await fetchCounts();

    } catch (error) {
      console.error("Move to cart error:", error);
      alert(error.message || "Failed ❌");
    }
  };

  // ✅ INCREASE QTY (UI ONLY)
  const increaseQty = (productId) => {
    setWishlist(wishlist.map(item =>
      item.productId === productId
        ? { ...item, qty: item.qty + 1 }
        : item
    ));
  };

  // ✅ DECREASE QTY (UI ONLY)
  const decreaseQty = (productId) => {
    setWishlist(wishlist.map(item =>
      item.productId === productId && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    ));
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
          <NavLink to="/cart" className="icon"><FaShoppingCart /></NavLink>
          <NavLink to="/wishlist" className="icon active"><FaHeart /></NavLink>
          <NavLink to="/notifications" className="icon"><FaBell /></NavLink>
          <NavLink to="/profile" className="icon"><FaUser /></NavLink>
        </div>
      </nav>

      {/* WISHLIST */}
      <section className="wishlist-container">

        {/* <h1>Wishlist</h1> */}

        <div className="wishlist-header">

          <h1>Wishlist</h1>

          {wishlist.length > 0 && (
            <button className="clear-btn" onClick={clearWishlist}>
              Clear Wishlist
            </button>
          )}

        </div>

        {wishlist.length === 0 ? (
          <p>No items in wishlist</p>
        ) : (

          wishlist.map((item) => (

            <div className="wishlist-item" key={item.productId}>

              <div className="item-left">

                <img
                  src={item.imageUrl ? `${BASE_URL}${item.imageUrl}` : pic}
                  alt="oil"
                />

                <div>
                  <h3>{item.productName}</h3>
                  <p>{item.size || "500ML"}</p>
                  <p>₹{item.price}</p>
                </div>

              </div>

              <div className="item-right">

                <div className="qty">

                  <button onClick={() => decreaseQty(item.productId)}>
                    <FaMinus />
                  </button>

                  <span>{item.qty}</span>

                  <button onClick={() => increaseQty(item.productId)}>
                    <FaPlus />
                  </button>

                </div>

                <p
                  className="remove"
                  onClick={() => removeItem(item.itemId)}
                >
                  Remove
                </p>

                {/* ✅ MOVE TO CART BUTTON */}
                <button
                  className="move-btn"
                  onClick={() => moveToCart(item)}
                >
                  Move to Cart
                </button>

              </div>

            </div>

          ))

        )}

      </section>

      {/* FOOTER */}
      <footer className="footer">

        {/* <div>
          <h3>Aurova Oils</h3>
          <p>
            We produce natural oils using traditional cold-pressed methods
            that preserve nutrients and flavor while ensuring purity.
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
  );
}