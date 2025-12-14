import api from "../api/axios";
import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async () => {
    await api.post("/auth/register", form);
    window.location.href = "/login";
  };

  return (
    <div className="centered">
      <div className="auth-card">
        <h2>🍬 Join Sweet Shop</h2>
        <p className="subtitle">Create an account to start shopping</p>

        <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <button className="btn-primary" onClick={submit}>
          Register
        </button>

        <p className="switch-text">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}
