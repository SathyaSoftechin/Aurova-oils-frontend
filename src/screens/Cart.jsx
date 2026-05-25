import "./Cart.css";
import "./footer.css";
import {
  FaShoppingCart,
  FaHeart,
  FaBell,
  FaUser,
  FaMinus,
  FaPlus,
  FaTrash
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import pic from "../images/pic.png";

const BASE_URL = "http://18.61.100.138:8080";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [pincode, setPincode] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  //  FETCH CART
  useEffect(() => {
    fetchCart();
    fetchAddresses();
  }, []);

  //   const applyCoupon = async () => {
  //     if (discount > 0) return;

  //     if (!couponCode.trim()) {
  //     setCouponMsg("Enter coupon code ❌");
  //     return;
  //   }

  //   try {
  //     const res = await fetch(`${BASE_URL}/api/coupons/${couponCode}`);

  //     if (!res.ok) {
  //       setCouponMsg("Invalid coupon ❌");
  //       return;
  //     }

  //     const coupon = await res.json();

  //     let discountValue = 0;

  //     if (coupon.percentage) {
  //       discountValue = grandTotal * coupon.discount / 100;
  //     } else {
  //       discountValue = coupon.discount;
  //     }

  //     if (discountValue > grandTotal) {
  //       discountValue = grandTotal;
  //     }

  //     setDiscount(discountValue);
  //     setFinalTotal(grandTotal - discountValue);
  //     setCouponMsg("Coupon applied ✅");

  //   } catch (err) {
  //     setCouponMsg("Error applying coupon ❌");
  //   }
  // };

  const applyCoupon = async () => {

    const token = localStorage.getItem("token");

    if (discount > 0) return;

    setCouponMsg("");

    const code = couponCode.trim();

    if (!code) {
      setCouponMsg("Enter coupon code ❌");
      return;
    }

    if (grandTotal === 0) {
      setCouponMsg("Cart is empty ❌");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/coupons/${code}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!res.ok) {
        setCouponMsg("Invalid coupon ❌");
        return;
      }

      const coupon = await res.json();

      let discountValue = 0;

      if (coupon.percentage) {
        discountValue = (grandTotal * coupon.discount) / 100;
      } else {
        discountValue = coupon.discount;
      }

      if (discountValue > grandTotal) {
        discountValue = grandTotal;
      }

      setDiscount(discountValue);
      setFinalTotal(grandTotal - discountValue);
      setCouponMsg("Coupon applied ✅");

    } catch (err) {
      setCouponMsg("Error applying coupon ❌");
    }
  };

  const removeCoupon = () => {
    setCouponCode("");
    setDiscount(0);
    setFinalTotal(0);
    setCouponMsg("Coupon removed ❌");
  };

  const fetchAddresses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/address`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setAddresses(data || []);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        console.log("No token found ❌");
        return;
      }

      const res = await fetch(`${BASE_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        console.log("Cart API failed:", res.status);
        return;
      }

      const data = await res.json();
      setCartItems(data.items || []);

    } catch (err) {
      console.log(err);
    }
  };
  const saveAddress = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!fullName || !mobile || !pincode || !newAddress) {
        alert("Please fill all fields ❌");
        return;
      }

      const res = await fetch(`${BASE_URL}/api/address`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          fullName,
          mobile,
          pincode,
          address: newAddress
        }),
      });


      if (!res.ok) {
        alert("Failed to save address ");
        return;
      }

      alert("Address saved ");
      setShowForm(false);

      //  refresh address list
      await fetchAddresses();

      //  clear inputs
      setFullName("");
      setMobile("");
      setPincode("");
      setNewAddress("");

    } catch (err) {
      console.log(err);
    }
  };


  const clearCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/cart/clear`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        alert("Failed to clear cart ❌");
        return;
      }

      //  clear UI
      setCartItems([]);

      alert("Cart cleared successfully 🧹");

    } catch (err) {
      console.log(err);
    }
  };

  //  UPDATE QUANTITY (FIXED)
  const updateQty = async (cartItemId, newQty) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(
        `${BASE_URL}/api/cart/${cartItemId}?quantity=${newQty}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      //  update UI
      setCartItems(prev =>
        prev.map(i =>
          i.cartItemId === cartItemId
            ? { ...i, quantity: newQty }
            : i
        )
      );

    } catch (err) {
      console.log(err);
    }
  };

  //  DELETE ITEM (FIXED)
  const removeItem = async (cartItemId) => {
    try {
      const token = localStorage.getItem("token");

      await fetch(`${BASE_URL}/api/cart/${cartItemId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      //  remove from UI
      setCartItems(prev =>
        prev.filter(i => i.cartItemId !== cartItemId)
      );

    } catch (err) {
      console.log(err);
    }
  };


  const placeOrder = async () => {
    try {
      const token = localStorage.getItem("token");

      //  no address available
      if (addresses.length === 0) {
        alert("Please add an address first ❌");
        return;
      }

      //  no selection
      if (!selectedAddressId) {
        alert("Please select an address ❌");
        return;
      }

      const body = {
        addressId: selectedAddressId,
        couponCode: couponCode
      };

      const res = await fetch(`${BASE_URL}/api/orders/place`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        alert("Order failed ❌");
        return;
      }

      await Promise.all(
        cartItems.map(item =>
          fetch(`${BASE_URL}/api/cart/${item.cartItemId}`, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
        )
      );

      setCartItems([]);

      alert("Order placed successfully ✅");

      window.location.href = "/notifications";

    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    }
  };

  //  CALCULATIONS
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = cartItems.length > 0 ? 30 : 0;
  const grandTotal = total + delivery;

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
          <NavLink to="/cart" className="icon active"><FaShoppingCart /></NavLink>
          <NavLink to="/wishlist" className="icon"><FaHeart /></NavLink>
          <NavLink to="/notifications" className="icon"><FaBell /></NavLink>
          <NavLink to="/profile" className="icon"><FaUser /></NavLink>
        </div>

      </nav>

      {/* CART */}
      <section className="cart-container">

        <div className="cart-header">
          <h1>Cart</h1>

          {cartItems.length > 0 && (
            <button className="clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </div>

        <div className="cart-grid">
          <div className="cart-left">

            <div className="offer-box">
              <h3>Available offers</h3>
              <div className="coupon">
                <input
                  placeholder="Enter Coupon Code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={discount > 0}
                />

                {discount === 0 ? (
                  <span onClick={applyCoupon} style={{ cursor: "pointer" }}>
                    Apply
                  </span>
                ) : (
                  <span
                    onClick={removeCoupon}
                    style={{ cursor: "pointer", color: "red" }}
                  >
                    Remove
                  </span>
                )}
              </div>
            </div>
            {couponMsg && (
              <p style={{ color: discount > 0 ? "green" : "red" }}>
                {couponMsg}
              </p>
            )}

            {discount > 0 && (
              <div>
                <p>Discount: ₹{discount}</p>
                <p>Final Total: ₹{finalTotal}</p>
              </div>
            )}

            <div className="address-box">
              <div className="address-head">
                <h3>Delivery Address</h3>
                <span
                  style={{ cursor: "pointer", color: "#d4a017", fontWeight: "bold" }}
                  onClick={() => setShowForm(true)}
                >
                  + New Address
                </span>
              </div>

              {/*  SHOW ADDRESSES */}
              {!showForm && addresses.map(addr => (
                <div
                  key={addr.id}
                  className={`address-card ${selectedAddressId === addr.id ? "selected" : ""
                    }`}
                  onClick={() => {
                    setSelectedAddressId(addr.id);

                    setFullName(addr.fullName);
                    setMobile(addr.mobile);
                    setPincode(addr.pincode);
                    setNewAddress(addr.address);
                  }}
                >
                  <strong>{addr.fullName}</strong>
                  <p>{addr.address} - {addr.pincode}</p>
                  <p>{addr.mobile}</p>
                </div>
              ))}

              {/*  SHOW FORM */}
              {showForm && (
                <div className="new-address-form">

                  <input
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />

                  <input
                    placeholder="Mobile"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />

                  <input
                    placeholder="Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />

                  <textarea
                    placeholder="Enter address"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                  />

                  <button className="save-address-btn" onClick={saveAddress}>
                    Save Address
                  </button>

                  <button
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                </div>
              )}

            </div>

          </div>

          {/* RIGHT */}
          <div className="cart-right">

            {cartItems.length === 0 ? (
              <p>Your cart is empty 🛒</p>
            ) : (
              cartItems.map(item => (

                <div className="product" key={item.cartItemId}>

                  {/* IMAGE */}
                  <img
                    src={
                      item.imageUrl
                        ? `${BASE_URL}${item.imageUrl}`
                        : pic
                    }
                    alt="product"
                  />

                  {/* INFO */}
                  <div>
                    <h3>{item.productName}</h3>
                    <p>₹{item.price}</p>
                  </div>

                  {/* QTY */}
                  <div className="qty">
                    <button
                      onClick={() =>
                        item.quantity > 1 &&
                        updateQty(item.cartItemId, item.quantity - 1)
                      }
                    >
                      <FaMinus />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQty(item.cartItemId, item.quantity + 1)
                      }
                    >
                      <FaPlus />
                    </button>
                  </div>

                  {/* DELETE */}
                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.cartItemId)}

                  >
                    <FaTrash />
                  </button>

                </div>

              ))
            )}

            <hr />

            <div className="price">
              <div>
                <p>Item Total</p>
                <p>₹{total}</p>
              </div>

              <div>
                <p>Delivery fees</p>
                <p>₹{delivery}</p>
              </div>
            </div>

            <hr />

            <div className="total">
              <p>Grand Total</p>
              <p>₹{discount > 0 ? finalTotal : grandTotal}</p>
            </div>

            <button className="order-btn" onClick={placeOrder}>
              Place Order
            </button>

            <p className="note">
              You can choose partial payment in the next step
            </p>

          </div>

        </div>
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