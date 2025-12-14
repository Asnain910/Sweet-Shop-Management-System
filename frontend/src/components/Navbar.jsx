import { isAdmin } from "../utils/auth";

export default function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="navbar">
      <h2>🍬 Sweet Shop</h2>

      <div className="nav-right">
        {isAdmin() && <span className="admin-badge">ADMIN</span>}
        <button className="btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
