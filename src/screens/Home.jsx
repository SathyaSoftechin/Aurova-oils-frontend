import "./Home.css";
import "./footer.css";
import { useState, useEffect } from "react";
import {
    FaShoppingCart,
    FaHeart,
    FaUser,
    FaSeedling,
    FaLeaf,
    FaShieldAlt,
    FaFlask,
    FaBell
} from "react-icons/fa";
import { NavLink, Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";
import heroOil from "../images/herooil.png";
import oil1 from "../images/oil.png";
import oil2 from "../images/oil.png";
import oil3 from "../images/oil.png";

export default function App() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [showAll, setShowAll] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    const [selectedVariants, setSelectedVariants] = useState({});
    const [selectedSize, setSelectedSize] = useState('');
    // const [wishlist, setWishlist] = useState([]);
    const [wishlist, setWishlist] = useState({
        products: [],
        wishlistId: null
    });
    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);

    const BASE_URL = "http://18.61.100.138:8080";

    useEffect(() => {

        fetch(`${BASE_URL}/api/products`)
            .then((res) => res.json())
            .then((data) => {
                console.log("Products:", data)
                setProducts(data)
            })
            .catch((err) => {
                console.log(err)
            })

    }, [])

    const fetchCounts = async () => {
        const token = localStorage.getItem("token");
        if (!token) return;

        try {
            // CART
            const cartRes = await fetch(`${BASE_URL}/api/cart`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (cartRes.ok) {
                const cartData = await cartRes.json();
                setCartCount(cartData.items?.length || 0);
            }

            // WISHLIST
            const wishRes = await fetch(`${BASE_URL}/api/wishlist`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (wishRes.ok) {
                const wishData = await wishRes.json();
                setWishlistCount(wishData.products?.length || 0);
            }

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchCounts();
    }, []);

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await fetch(`${BASE_URL}/api/wishlist`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await res.json();

                console.log("Wishlist API:", data);

                const updatedData = (data.products || []).map(item => ({
                    ...item,
                    qty: item.qty || 1
                }));

                setWishlist(updatedData);

                const map = {};
                (data.products || []).forEach((item) => {
                    const key = `${item.productId}-${item.size}`;
                    map[key] = item.itemId;
                });

                setFavorites(map);

            } catch (err) {
                console.log(err);
            }
        };

        fetchWishlist();
    }, []);

    const fetchCart = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${BASE_URL}/api/cart`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await res.json();
            setCartItems(data.items || []);

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const isInCart = (productId) => {
        return cartItems.some(item => item.productId === productId);
    };


    const toggleFavorite = async (productId) => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first ❌");
                return;
            }

            const selectedVariant = selectedVariants[productId];

            if (!selectedVariant) {
                alert("Please select size");
                return;
            }

            const key = `${productId}-${selectedVariant.size}`;

            // 🔴 REMOVE
            if (favorites[key]) {
                const itemId = favorites[key];

                await fetch(`${BASE_URL}/api/wishlist/${itemId}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const updated = { ...favorites };
                delete updated[key];
                setFavorites(updated);

            } else {
                // 🟢 ADD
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

                // 🔥 find correct itemId from response
                const addedItem = data.products.find(
                    (p) =>
                        p.productId === productId &&
                        p.size === selectedVariant.size
                );

                if (!addedItem) return;

                setFavorites({
                    ...favorites,
                    [key]: addedItem.itemId,
                });
            }
        } catch (error) {
            console.error(error);
        }
    };

    const addToCartAPI = async (productId) => {
        try {
            const token = localStorage.getItem("token");
            const selectedVariant = selectedVariants[productId];

            if (!token) {
                alert("Please login first ❌");
                return;
            }

            // 🔥 SAME CHECK AS WISHLIST
            if (!selectedVariant) {
                alert("Please select size");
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
                    size: selectedVariant.size   // ✅ no null now
                })
            });

            if (!response.ok) throw new Error();

            await fetchCart();
            fetchCounts();

        } catch (error) {
            console.error(error);
        }
    };

    const benefits = [
        { icon: <FaHeart />, title: "Heart Healthy" },
        { icon: <FaLeaf />, title: "Rich in Antioxidants" },
        { icon: <FaSeedling />, title: "Natural & Chemical Free" },
        { icon: <FaShieldAlt />, title: "Cold Pressed Process" },
        { icon: <FaHeart />, title: "Improves Digestion" }
    ];

    return (
        <div>

            {/* NAVBAR */}

            <nav className="navbar">

                <h2>Aurova Oils</h2>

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
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </NavLink>

                    <NavLink to="/wishlist" className={({ isActive }) => isActive ? "icon active" : "icon"}>
                        <FaHeart />
                        {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
                    </NavLink>

                    <NavLink to="/notifications" className={({ isActive }) => isActive ? "icon active" : "icon"}>
                        <FaBell />
                    </NavLink>

                    <NavLink to="/profile" className={({ isActive }) => isActive ? "icon active" : "icon"}>
                        <FaUser />
                    </NavLink>

                </div>

            </nav>

            {/* HERO */}

            <section className="hero">

                <div className="hero-text">

                    <span className="badge">100% Cold Pressed & Natural</span>

                    <h1>
                        Pure & Natural <br />
                        <span>Cooking Oils</span> for Healthy Living
                    </h1>

                    <p>
                        Cold-pressed chemical-free oils made from the finest seeds.
                    </p>

                    <div className="hero-buttons">
                        <button
                            className="btn-primary"
                            onClick={() => navigate("/oils")}
                        >
                            Shop Oils
                        </button>
                        <button
                            className="btn-outline"
                            onClick={() => navigate("/benefits")}
                        >
                            Explore Benefits
                        </button>
                    </div>

                    <div className="stats">

                        <div>
                            <h3>50K+</h3>
                            <p>Happy Customers</p>
                        </div>

                        <div>
                            <h3>8+</h3>
                            <p>Premium Oils</p>
                        </div>

                        <div>
                            <h3>100%</h3>
                            <p>Natural</p>
                        </div>

                    </div>

                </div>

                <div className="hero-right">

                    <img src={heroOil} className="hero-img" />

                    <div className="oil-thumbnails">

                        <div className="thumb">
                            <img src={oil1} />
                        </div>

                        <div className="thumb">
                            <img src={oil2} />
                        </div>

                        <div className="thumb">
                            <img src={oil3} />
                        </div>

                    </div>

                </div>

            </section>

            {/* PRODUCTS */}

            <section className="products">

                <p className="collection">Our Collection</p>

                <h2 className="product-title">
                    Featured <span>Premium Oils</span>
                </h2>

                <div className="product-grid">

                    {products.slice(0, showAll ? 6 : 3).map((item) => {

                        // const variants = item.variants ? JSON.parse(item.variants) : [];
                        const safeParseArray = (value) => {
                            try {
                                if (!value) return [];
                                const parsed = typeof value === "string" ? JSON.parse(value) : value;
                                return parsed || [];
                            } catch {
                                return [];
                            }
                        };

                        const variants = safeParseArray(item.variants);

                        const selectedVariant = selectedVariants[item.productId];

                        const key = selectedVariant
                            ? `${item.productId}-${selectedVariant.size}`
                            : null;

                        const isFavorite = key && favorites[key];

                        return (

                            <div className="card" key={item.productId}>

                                <div
                                    className={`wishlist ${isFavorite ? "active" : ""}`}
                                    onClick={() => {
                                        if (!selectedVariant) {
                                            alert("Please select size");
                                            return;
                                        }
                                        toggleFavorite(item.productId);
                                    }}
                                >
                                    <FaHeart />
                                </div>

                                <div className="card-img">
                                    <img src={`${BASE_URL}${item.imageUrl}`} alt={item.name} />
                                </div>

                                <div className="card-info">

                                    <div className="title-row">
                                        <h3>{item.name}</h3>
                                        <span className="price">
                                            ₹{selectedVariants[item.productId]?.price || item.price}
                                        </span>
                                    </div>

                                    <p>{item.description}</p>

                                    {variants.length > 0 && (
                                        <select className="variant-dropdown"
                                            value={selectedVariants[item.productId]?.size || ''}
                                            onChange={(e) => {
                                                const selected = variants.find(v => v.size === e.target.value)
                                                if (!selected) return;

                                                setSelectedVariants(prev => ({
                                                    ...prev,
                                                    [item.productId]: selected
                                                }));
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

                                    <button
                                        className={`btn-cart ${isInCart(item.productId) ? "added" : ""}`}
                                        onClick={() => addToCartAPI(item.productId)}
                                    >
                                        <FaShoppingCart />
                                        {isInCart(item.productId) ? "Added" : "Add to Cart"}
                                    </button>

                                    <NavLink to={`/products/${item.productId}`} className="details">
                                        View Details
                                    </NavLink>

                                </div>

                            </div>

                        );
                    })}

                </div>

                <div className="view-all">

                    <button
                        className="view-btn"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Close Oils" : "View all Oils"}
                    </button>

                </div>

            </section>

            {/* HEALTH BENEFITS */}

            <section className="benefits">

                <p className="benefit-small">Why Natural Oils?</p>

                <h2 className="benefit-title">
                    Health <span>Benefits</span>
                </h2>

                <div className="benefit-grid">

                    {benefits.map((item, index) => (
                        <div className="benefit-card" key={index}>

                            <div className="benefit-icon">
                                {item.icon}
                            </div>

                            <h4>{item.title}</h4>

                            <p>
                                Rich in monounsaturated fats that support cardiovascular health.
                            </p>

                        </div>
                    ))}

                </div>

            </section>
            {/* WHY CHOOSE OUR OILS */}

            <section className="promise">

                <p className="promise-small">Our Promise</p>

                <h2 className="promise-title">
                    Why Choose <span>Our Oils</span>
                </h2>

                <div className="promise-grid">

                    <div className="promise-card">
                        <div className="promise-icon"><FaLeaf /></div>
                        <h3>100% Natural</h3>
                        <p>Pure oils with no blending or adulteration.</p>
                    </div>

                    <div className="promise-card">
                        <div className="promise-icon"><FaSeedling /></div>
                        <h3>Traditional Cold Pressed</h3>
                        <p>Wooden Ghani method preserves all nutrients.</p>
                    </div>

                    <div className="promise-card">
                        <div className="promise-icon"><FaShieldAlt /></div>
                        <h3>No Preservatives</h3>
                        <p>Zero chemicals, zero preservatives, zero compromise.</p>
                    </div>

                    <div className="promise-card">
                        <div className="promise-icon"><FaShoppingCart /></div>
                        <h3>Farm to Kitchen</h3>
                        <p>Direct sourcing from trusted farmers.</p>
                    </div>

                    <div className="promise-card">
                        <div className="promise-icon"><FaFlask /></div>
                        <h3>Lab Tested Quality</h3>
                        <p>Every batch tested for purity and safety.</p>
                    </div>

                </div>

            </section>


            {/* TESTIMONIALS */}

            <section className="testimonials">

                <p className="testimonial-small">Testimonials</p>

                <h2 className="testimonial-title">
                    What Our <span>Customers</span> Say
                </h2>

                <div className="testimonial-grid">

                    <div className="testimonial-card">

                        <div className="testimonial-user">
                            <h3>Anusha</h3>
                        </div>

                        <p>
                            "I was looking for something more natural and this seems like a good choice. The taste feels clean and authentic."
                        </p>

                        <div className="stars">
                            ★★★★★
                        </div>

                    </div>


                    <div className="testimonial-card center">

                        <div className="testimonial-user">

                            <h3>Swetha</h3>
                        </div>

                        <p>
                            "Best groundnut oil I have ever used. Natural taste and aroma
                            that reminds me of my grandmother's cooking!"
                        </p>

                        <div className="stars">
                            ★★★★★
                        </div>

                    </div>


                    <div className="testimonial-card">

                        <div className="testimonial-user">

                            <h3>Vivekananda</h3>
                        </div>

                        <p>
                            "Pretty happy with the product so far. The aroma is mild and doesn’t overpower the dish, which I like"
                        </p>

                        <div className="stars">
                            ★★★★★
                        </div>

                    </div>

                </div>

            </section>
            {/* FOOTER */}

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
                © 2026 Aurova Oils. All rights reserved. Made with ❤️ for healthy living.
            </div>
        </div>
    );
}
