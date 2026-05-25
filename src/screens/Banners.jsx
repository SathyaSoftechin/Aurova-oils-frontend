import { useState, useEffect } from "react";
import "./Banners.css";

const BASE_URL = "http://18.61.100.138:8080";

export default function Banners() {

  const [banners, setBanners] = useState([]);
  const [activeBanners, setActiveBanners] = useState([]);

  const [form, setForm] = useState({
    title: "",
    subtitle: "",
    buttonText: "",
    image: null
  });

  //  FETCH BANNERS
  const fetchBanners = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/api/admin/banners`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    setBanners(data);
  };


  const fetchActiveBanners = async () => {
    const res = await fetch(`${BASE_URL}/api/banners`);
    const data = await res.json();
    setActiveBanners(data);
  };

  useEffect(() => {
    fetchBanners();
    fetchActiveBanners();
  }, []);

  //  HANDLE INPUT
  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  //  SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("subtitle", form.subtitle);
    formData.append("buttonText", form.buttonText);
    formData.append("image", form.image);

    if (!form.image) {
      alert("Please select an image");
      return;
    }

    const res = await fetch(`${BASE_URL}/api/admin/banners`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    if (!res.ok) {
      alert("Upload failed");
      return;
    }

    setForm({
      title: "",
      subtitle: "",
      buttonText: "",
      image: null
    });

    fetchBanners();
    fetchActiveBanners();
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/api/admin/banners/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!res.ok) {
      alert("Delete failed");
      return;
    }

    fetchBanners();
    fetchActiveBanners(); // keep both updated
  };

  return (
    <div className="banner-page">

      <div className="banner-form">
        <h2>Add Banner</h2>

        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" onChange={handleChange} />
          <input name="subtitle" placeholder="Subtitle" onChange={handleChange} />
          <input name="buttonText" placeholder="Button Text" onChange={handleChange} />
          <input type="file" name="image" onChange={handleChange} />

          <button type="submit">Upload</button>
        </form>
      </div>

      <h2>All Banners</h2>

      <div className="banner-grid">
        {banners.map(b => (
          <div className="banner-card" key={b.id}>
            <img src={`${BASE_URL}${b.imageUrl}`} alt="" />
            <h4>{b.title}</h4>

            <button onClick={() => handleDelete(b.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <h2>Live Offers (User View)</h2>

      <div className="banner-grid">
        {activeBanners.map(b => (
          <div className="banner-card" key={b.id}>
            <img src={`${BASE_URL}${b.imageUrl}`} alt="" />
            <h4>{b.title}</h4>
          </div>
        ))}
      </div>

    </div>
  );
}