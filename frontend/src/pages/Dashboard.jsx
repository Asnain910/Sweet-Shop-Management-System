import api from "../api/axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [sweets, setSweets] = useState([]);
  const [error, setError] = useState("");

  // 🔍 Filters
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // Load all sweets
  const loadAllSweets = async () => {
    try {
      const res = await api.get("/sweets");
      setSweets(res.data);
    } catch {
      setError("Session expired. Please login again.");
      localStorage.removeItem("token");
    }
  };

  // Search sweets
  const searchSweets = async () => {
    try {
      const res = await api.get("/sweets/search", {
        params: {
          name,
          category,
          minPrice,
          maxPrice,
        },
      });
      setSweets(res.data);
    } catch {
      setError("Failed to search sweets");
    }
  };

  const buySweet = async (id) => {
    await api.post(`/sweets/${id}/purchase`);
    searchSweets();
  };

  useEffect(() => {
    loadAllSweets();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>🍬 Explore Sweets</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* 🔍 SEARCH & FILTER BAR */}
        <div className="search-bar">
          <input
            placeholder="Search by name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <button className="btn-primary" onClick={searchSweets}>
            Search
          </button>

          <button
            className="btn-danger"
            onClick={() => {
              setName("");
              setCategory("");
              setMinPrice("");
              setMaxPrice("");
              loadAllSweets();
            }}
          >
            Reset
          </button>
        </div>

        {/* SWEETS LIST */}
        {sweets.length === 0 && (
          <p style={{ marginTop: "1rem", color: "#7a7a7a" }}>
            No sweets found 🍩
          </p>
        )}

        {sweets.map((sweet) => (
          <div key={sweet._id} className="sweet-card">
            <h3>{sweet.name}</h3>
            <p>Category: {sweet.category}</p>
            <p>Price: ₹{sweet.price}</p>
            <p>Available: {sweet.quantity}</p>

            <button
              className="btn-primary"
              disabled={sweet.quantity === 0}
              onClick={() => buySweet(sweet._id)}
            >
              {sweet.quantity === 0 ? "Out of Stock" : "Buy"}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
