import "./Products.css";
import { useEffect, useState } from "react";
import {
  FaBell,
  FaUser,
  FaSignOutAlt,
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaCog,
  FaClipboardList,
  FaTrash,
  FaEdit
} from "react-icons/fa";
import { HiOutlineInbox, HiOutlineDocumentText } from "react-icons/hi";
import { NavLink } from "react-router-dom";

export default function Products() {

  const BASE_URL = "http://18.61.100.138:8080";

  const [products, setProducts] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [variants, setVariants] = useState([]);

  const [variantInput, setVariantInput] = useState({
    size: "",
    price: ""
  });
  const [nutrientsList, setNutrientsList] = useState([
    { key: "", value: "" }
  ]);

  const addVariant = () => {
    if (!variantInput.size || !variantInput.price) return;

    setVariants(prev => [...prev, variantInput]);
    setVariantInput({ size: "", price: "" });
  };

  const removeVariant = (index) => {
    setVariants(prev => prev.filter((_, i) => i !== index));
  };

  const handleNutrientChange = (index, field, value) => {
    const updated = [...nutrientsList];
    updated[index][field] = value;
    setNutrientsList(updated);
  };

  const addRow = () => {
    setNutrientsList([...nutrientsList, { key: "", value: "" }]);
  };

  const removeRow = (index) => {
    const updated = nutrientsList.filter((_, i) => i !== index);
    setNutrientsList(updated.length > 0 ? updated : [{ key: "", value: "" }]);
  };

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    variants: "",
    benefits: "",
    usage: "",
    ingredients: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/admin/products`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      const data = await res.json();
      setProducts(data);

    } catch (err) {
      console.log("FETCH ERROR:", err);
    }
  };
  // const handleAdd = async () => {
  //   const formData = new FormData();

  //   const nutrientsObject = {};
  //   nutrientsList.forEach(item => {
  //     if (item.key && item.value) {
  //       nutrientsObject[item.key] = item.value;
  //     }
  //   });


  //   Object.keys(form).forEach(key => {
  //   if (key !== "variants") {
  //     formData.append(key, form[key] || "");
  //   }
  // });

  //   //  ADD THESE (IMPORTANT)
  //   formData.append("variants", JSON.stringify(variants || []));
  //   formData.append("nutrients", JSON.stringify(nutrientsObject || {}));

  //   formData.append("image", image);

  //   const res = await fetch(`${BASE_URL}/api/admin/products`, {
  //     method: "POST",
  //     headers: {
  //       Authorization: `Bearer ${localStorage.getItem("token")}`
  //     },
  //     body: formData
  //   });

  //   const data = await res.json();

  //   setProducts(prev => [...prev, data]);
  //   setShowForm(false);
  // };

  const handleAdd = async () => {
    try {
      const formData = new FormData();

      // ✅ nutrients
      const nutrientsObject = {};
      nutrientsList.forEach(item => {
        if (item.key && item.value) {
          nutrientsObject[item.key] = item.value;
        }
      });

      // ✅ EXPLICIT FIELDS (NO LOOP)
      formData.append("name", form.name || "");
      formData.append("description", form.description || "");
      formData.append("price", Number(form.price) || 0);
      formData.append("category", form.category || "");
      formData.append("stock", Number(form.stock) || 0);

      formData.append("benefits", form.benefits || "");
      formData.append("usage", form.usage || "");
      formData.append("ingredients", form.ingredients || "");

      // ✅ JSON fields
      formData.append("variants", JSON.stringify(variants || []));
      formData.append("nutrients", JSON.stringify(nutrientsObject || {}));

      // ✅ image (required for add)
      if (!image) {
        alert("Image is required");
        return;
      }
      formData.append("image", image);

      const res = await fetch(`${BASE_URL}/api/admin/products`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: formData
      });

      const text = await res.text();

      if (!res.ok) {
        alert(text);
        return;
      }

      fetchProducts(); // refresh list
      setShowForm(false);

    } catch (err) {
      console.error("ADD ERROR:", err);
    }
  };


  // const handleUpdate = async () => {
  //   const formData = new FormData();

  //   const nutrientsObject = {};
  //   nutrientsList.forEach(item => {
  //     if (item.key && item.value) {
  //       nutrientsObject[item.key] = item.value;
  //     }
  //   });

  //   Object.keys(form).forEach(key => {
  //   if (key !== "variants") {
  //     formData.append(key, form[key] || "");
  //   }
  // });

  //   // ✅ ADD THESE
  //   formData.append("variants", JSON.stringify(variants || []));
  //   formData.append("nutrients", JSON.stringify(nutrientsObject || {}));

  //   if (image) {
  //     formData.append("image", image);
  //   }

  //   const res = await fetch(`${BASE_URL}/api/admin/products/${editingProduct.productId}`, {
  //     method: "PUT",
  //     headers: {
  //       Authorization: `Bearer ${localStorage.getItem("token")}`
  //     },
  //     body: formData
  //   });

  //   const updated = await res.json();

  //   fetchProducts();

  //   setEditingProduct(null);
  //   setShowForm(false);
  // };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();

      // ✅ nutrients
      const nutrientsObject = {};
      nutrientsList.forEach(item => {
        if (item.key && item.value) {
          nutrientsObject[item.key] = item.value;
        }
      });

      // ✅ EXPLICIT FIELDS (NO LOOP)
      formData.append("name", form.name || "");
      formData.append("description", form.description || "");
      formData.append("price", Number(form.price) || 0);
      formData.append("category", form.category || "");
      formData.append("stock", Number(form.stock) || 0);

      formData.append("benefits", form.benefits || "");
      formData.append("usage", form.usage || "");
      formData.append("ingredients", form.ingredients || "");

      // ✅ JSON fields
      formData.append("variants", JSON.stringify(variants || []));
      formData.append("nutrients", JSON.stringify(nutrientsObject || {}));

      // ✅ image optional
      if (image) {
        formData.append("image", image);
      }

      const res = await fetch(
        `${BASE_URL}/api/admin/products/${editingProduct.productId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: formData
        }
      );

      const text = await res.text();

      if (!res.ok) {
        alert(text);
        return;
      }

      fetchProducts(); // refresh list
      setEditingProduct(null);
      setShowForm(false);

    } catch (err) {
      console.error("UPDATE ERROR:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ DELETE PRODUCT
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/admin/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (res.ok) {
        setProducts(prev => prev.filter(p => p.productId !== id));
      }

    } catch (err) {
      console.log(err);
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

        <NavLink to="/products" className="menu active">
          <FaBox /> Products
        </NavLink>

        <NavLink to="/dashboardorders" className="menu">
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
          <input placeholder="Search here...................." className="search" />

          <div className="top-icons">
            <FaBell />
            <FaUser />
            <FaSignOutAlt />
          </div>
        </div>

        {/* PAGE */}
        <div className="products-page">

          <div className="header">
            <div>
              <h1>Products</h1>
              <p>Here you're able to see the products</p>
            </div>

            <button className="add-btn" onClick={() => {
              setEditingProduct(null);
              setForm({
                name: "",
                description: "",
                price: "",
                category: "",
                stock: "",
                variants: "",
                benefits: "",
                usage: "",
                ingredients: ""
              });
              setVariants([]);
              setNutrientsList([{ key: "", value: "" }]);
              setImage(null);
              setShowForm(true);
            }}>Add Product</button>
          </div>
          {showForm && (
            // <div className="form-container">
            <div className="form-container" key={editingProduct?.productId || "new"}>

              <div className="form-row">
                <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} />
                <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
              </div>

              <div className="form-row">
                <input name="price" placeholder="Base Price" value={form.price} onChange={handleChange} />
                <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} />
              </div>

              <textarea
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                className="textarea"
              />
              <textarea
                name="benefits"
                placeholder="Benefits"
                value={form.benefits}
                onChange={handleChange}
                className="textarea"
              />

              <textarea
                name="usage"
                placeholder="Usage"
                value={form.usage}
                onChange={handleChange}
                className="textarea"
              />

              <textarea
                name="ingredients"
                placeholder="Ingredients"
                // value={form.ingredients}
                value={form.ingredients || ""}
                onChange={handleChange}
                className="textarea"
              />

              {/* VARIANTS */}
              <div className="variant-box">

                <h4>Add Variants</h4>

                <div className="form-row">
                  <input
                    placeholder="Size (e.g 250ml)"
                    value={variantInput.size}
                    onChange={(e) => setVariantInput({ ...variantInput, size: e.target.value })}
                  />

                  <input
                    placeholder="Price"
                    value={variantInput.price}
                    onChange={(e) => setVariantInput({ ...variantInput, price: e.target.value })}
                  />

                  <button className="small-btn" onClick={addVariant}>Add</button>
                </div>

                {/* SHOW VARIANTS */}
                <div className="variant-list">
                  {variants.map((v, i) => (
                    <div key={i} className="variant-item">
                      {v.size} - ₹{v.price}
                      <span onClick={() => removeVariant(i)}>✖</span>
                    </div>
                  ))}
                </div>

              </div>

              <div className="nutrition-admin">
                <h4>Nutritional Info</h4>

                {nutrientsList.map((item, index) => (
                  <div key={index}>
                    <input
                      placeholder="Key"
                      value={item.key}
                      onChange={(e) =>
                        handleNutrientChange(index, "key", e.target.value)
                      }
                    />

                    <input
                      placeholder="Value"
                      value={item.value}
                      onChange={(e) =>
                        handleNutrientChange(index, "value", e.target.value)
                      }
                    />

                    <button onClick={() => removeRow(index)}>❌</button>
                  </div>
                ))}

                <button onClick={addRow}>+ Add</button>
              </div>

              {/* IMAGE */}
              <input type="file" className="file-input" onChange={(e) => setImage(e.target.files[0])} />

              {/* BUTTON */}
              <div className="form-actions">
                {editingProduct ? (
                  <button className="primary-btn" onClick={handleUpdate}>Update Product</button>
                ) : (
                  <button className="primary-btn" onClick={handleAdd}>Add Product</button>
                )}
              </div>

            </div>
          )}

          {/* TABLE */}
          <table>

            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item) => {

                let variants = [];
                try {
                  variants = item.variants ? JSON.parse(item.variants) : [];
                } catch {
                  variants = [];
                }

                return (
                  <tr key={item.productId}>

                    {/* IMAGE */}
                    <td>
                      <img
                        src={`${BASE_URL}${item.imageUrl}`}
                        alt={item.name}
                        style={{ width: "50px", height: "50px", objectFit: "cover" }}
                      />
                    </td>

                    {/* NAME */}
                    <td>{item.name}</td>

                    {/* CATEGORY */}
                    <td>{item.category}</td>

                    {/* QUANTITY */}
                    <td>
                      {variants && variants.length > 0
                        ? variants.map(v => v.size).join(", ")
                        : "-"}
                    </td>

                    {/* PRICE */}
                    <td>
                      {variants && variants.length > 0
                        ? variants.map(v => `₹${v.price}`).join(", ")
                        : `₹${item.price}`}
                    </td>

                    {/* STOCK */}
                    <td>{item.stock}</td>

                    {/* ACTION */}
                    <td className="actions">
                      <FaTrash
                        className="delete"
                        onClick={() => handleDelete(item.productId)}
                      />
                      <FaEdit
                        className="edit"
                        //             onClick={() => {
                        //               setEditingProduct(item);
                        //               setForm({
                        //   name: item.name || "",
                        //   description: item.description || "",
                        //   price: item.price || "",
                        //   category: item.category || "",
                        //   stock: item.stock || "",
                        //   variants: "",
                        //   benefits: item.benefits || "",
                        //   usage: item.usage || "",
                        //   ingredients: item.ingredients || ""
                        // });
                        //               // load variants into state
                        //               try {
                        //                 setVariants(item.variants ? JSON.parse(item.variants) : []);
                        //               } catch {
                        //                 setVariants([]);
                        //               }
                        //               try {
                        //   const parsed = item.nutrients ? JSON.parse(item.nutrients) : {};

                        //   const list = Object.entries(parsed).map(([key, value]) => ({
                        //     key,
                        //     value
                        //   }));

                        //   setNutrientsList(list.length > 0 ? list : [{ key: "", value: "" }]);

                        // } catch {
                        //   setNutrientsList([{ key: "", value: "" }]);
                        // }
                        // //  setTimeout(() => {
                        // //   setShowForm(true);
                        // // }, 0);
                        // setShowForm(true);
                        //             }}
                        onClick={() => {
                          setEditingProduct(item);

                          // ✅ RESET FIRST (IMPORTANT)
                          setForm({
                            name: "",
                            description: "",
                            price: "",
                            category: "",
                            stock: "",
                            variants: "",
                            benefits: "",
                            usage: "",
                            ingredients: ""
                          });

                          // ✅ SET DATA AFTER RESET
                          setForm({
                            name: item.name || "",
                            description: item.description || "",
                            price: item.price || "",
                            category: item.category || "",
                            stock: item.stock || "",
                            variants: "",
                            benefits: item.benefits || "",
                            usage: item.usage || "",
                            ingredients: item.ingredients || ""
                          });

                          // ✅ variants
                          try {
                            setVariants(item.variants ? JSON.parse(item.variants) : []);
                          } catch {
                            setVariants([]);
                          }

                          // ✅ nutrients
                          try {
                            const parsed = item.nutrients ? JSON.parse(item.nutrients) : {};
                            const list = Object.entries(parsed).map(([key, value]) => ({
                              key,
                              value
                            }));

                            setNutrientsList(list.length > 0 ? list : [{ key: "", value: "" }]);
                          } catch {
                            setNutrientsList([{ key: "", value: "" }]);
                          }

                          // ✅ show form LAST
                          setShowForm(true);
                        }}
                      />
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}