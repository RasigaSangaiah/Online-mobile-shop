import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(search)}`);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ backgroundColor: "#0d3b66" }}>
      <div className="container">
        <Link className="navbar-brand" to="/">📱 MobiShop</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-3">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>
            {userInfo?.role === "admin" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin/dashboard">Admin</Link>
              </li>
            )}
          </ul>
          <form className="d-flex me-3" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search mobiles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-outline-light" type="submit">Search</button>
          </form>
          <ul className="navbar-nav align-items-lg-center">
            {userInfo && userInfo.role !== "admin" && (
              <li className="nav-item">
                <Link className="nav-link position-relative" to="/cart">
                  🛒 Cart
                  {cartItems.length > 0 && (
                    <span className="badge bg-danger rounded-pill ms-1">{cartItems.length}</span>
                  )}
                </Link>
              </li>
            )}
            {userInfo ? (
              <>
                {userInfo.role !== "admin" && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/my-orders">My Orders</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/profile">Profile</Link>
                    </li>
                  </>
                )}
                <li className="nav-item">
                  <button className="btn btn-accent btn-sm ms-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-accent btn-sm ms-2" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
