import api from "../api/axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Toast from "../components/Toast";

export default function Admin() {
  const [sweets, setSweets] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: 0,
    quantity: 0,
  });
  const [toast, setToast] = useState({ message: "", type: "" });

  const loadSweets = async () => {
    try {
      const res = await api.get("/sweets");
      setSweets(res.data);
    } catch {
      setToast({ message: "Admin access required", type: "error" });
    }
  };

  const addSweet = async () => {
    try {
      await api.post("/sweets", form);
      setToast({ message: "Sweet added successfully!", type: "success" });
      setForm({ name: "", category: "", price: 0, quantity: 0 });
      loadSweets();
    } catch {
      setToast({ message: "Only admin can add sweets", type: "error" });
    }
  };

  const deleteSweet = async (id) => {
    await api.delete(`/sweets/${id}`);
    loadSweets();
  };

  useEffect(() => {
    loadSweets();
  }, []);

  return (
    <>
      <Navbar />
      <Toast message={toast.message} type={toast.type} />

      <div className="container">
        <h2>Admin Panel</h2>

        <div className="admin-form">
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
          />
          <input
            type="number"
            placeholder="Quantity"
            value={form.quantity}
            onChange={(e) =>
              setForm({ ...form, quantity: Number(e.target.value) })
            }
          />

          <button className="btn-success" onClick={addSweet}>
            Add Sweet
          </button>
        </div>

        {sweets.map((sweet) => (
          <div key={sweet._id} className="sweet-card">
            <strong>{sweet.name}</strong>
            <button
              className="btn-danger"
              onClick={() => deleteSweet(sweet._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
