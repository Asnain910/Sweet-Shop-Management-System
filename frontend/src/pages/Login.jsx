import api from "../api/axios";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/";
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="centered">
      <div className="auth-card">
        <h2>🍭 Sweet Shop</h2>
        <p className="subtitle">Login to explore delicious sweets</p>

        {error && <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>}

        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button className="btn-primary" onClick={login}>
          Login
        </button>

        <p className="switch-text">
          New here? <a href="/register">Create an account</a>
        </p>
      </div>
    </div>
  );
}
