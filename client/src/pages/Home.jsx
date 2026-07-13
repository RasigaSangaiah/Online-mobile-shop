import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";

const BRANDS = ["Apple", "Samsung", "OnePlus", "Xiaomi", "Vivo", "Oppo", "Realme", "Motorola", "Nothing", "Google Pixel"];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get("/products");
        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="container my-4">
      <div className="hero-banner text-center">
        <h1 className="display-5 fw-bold">Find Your Perfect Mobile</h1>
        <p className="lead">Latest smartphones from top brands at the best prices</p>
        <Link to="/products" className="btn btn-accent btn-lg mt-2">Shop Now</Link>
      </div>

      <h4 className="mb-3">Shop by Brand</h4>
      <div className="d-flex flex-wrap gap-2 mb-5">
        {BRANDS.map((b) => (
          <Link key={b} to={`/products?brand=${encodeURIComponent(b)}`} className="brand-pill text-decoration-none">
            {b}
          </Link>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Featured Mobiles</h4>
        <Link to="/products" className="btn btn-sm btn-outline-primary">View All</Link>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="row">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
