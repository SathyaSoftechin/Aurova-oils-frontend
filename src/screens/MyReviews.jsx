import React, { useEffect, useState } from "react";

const BASE_URL = "http://18.61.100.138:8080";

export default function MyReviews() {

  const [reviews, setReviews] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/api/reviews/user`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    setReviews(data);
  };

  //  DELETE
  const deleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    const token = localStorage.getItem("token");

    await fetch(`${BASE_URL}/api/reviews/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    fetchReviews();
  };

  //  UPDATE
  const updateReview = async (id) => {
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BASE_URL}/api/reviews/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editData)
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      alert("Updated successfully");
      setEditingId(null);
      fetchReviews();

    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Reviews</h2>

      {reviews.map(r => (
        <div key={r.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>

          <h4>{r.productName}</h4>

          {/* ⭐ rating */}
          <p>{"⭐".repeat(r.overallRating)}</p>

          {/* EDIT MODE */}

          {editingId === r.id ? (
            <>
              {/* ⭐ STAR EDITING */}
              {["packagingRating", "deliveryRating", "supportRating", "overallRating"].map(field => (
                <div key={field}>
                  <p>{field.replace("Rating", "")}</p>
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      style={{
                        cursor: "pointer",
                        fontSize: "20px",
                        color: star <= (editData[field] || 0) ? "gold" : "gray"
                      }}
                      onClick={() =>
                        setEditData({ ...editData, [field]: star })
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
              ))}

              {/* COMMENT */}
              <textarea
                value={editData.comment || ""}
                onChange={(e) =>
                  setEditData({ ...editData, comment: e.target.value })
                }
              />

              {/* SAVE BUTTON */}
              <button
                disabled={!editData.comment?.trim()}
                onClick={() => updateReview(r.id)}
              >
                Save
              </button>
              <button onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </>
          ) : (
            <p>{r.comment}</p>
          )}

          <button onClick={() => {
            setEditingId(r.id);
            setEditData({
              orderItemId: r.orderItemId,
              packagingRating: r.packagingRating,
              deliveryRating: r.deliveryRating,
              supportRating: r.supportRating,
              overallRating: r.overallRating,
              comment: r.comment
            });
          }}>
            Edit
          </button>

          <button onClick={() => deleteReview(r.id)}>
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}