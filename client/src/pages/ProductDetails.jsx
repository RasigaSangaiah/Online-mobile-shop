import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import Spinner from "../components/Spinner";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { userInfo } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        toast.error("Product not found");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!userInfo) {
      toast.info("Please login to add items to cart");
      navigate("/login");
      return;
    }
    try {
      await addToCart(product._id, 1);
      toast.success("Added to cart!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add to cart");
    }
  };

  if (loading) return <Spinner />;
  if (!product) return <p className="text-center my-5">Product not found.</p>;

  return (
    <div className="container my-4">
      <button className="btn btn-outline-secondary mb-3" onClick={() => navigate(-1)}>
        &larr; Back
      </button>
      <div className="row">
        <div className="col-md-5 mb-4">
          <img src={product.image} alt={product.name} className="img-fluid rounded shadow-sm" />
        </div>
        <div className="col-md-7">
          <span className="badge bg-secondary mb-2">{product.brand}</span>
          <h2>{product.name}</h2>
          <p className="mb-1">⭐ {product.rating} / 5</p>
          <h3 className="text-primary my-3">₹{product.price.toLocaleString()}</h3>
          <p>{product.description}</p>

          <table className="table table-bordered w-auto">
            <tbody>
              <tr><th>RAM</th><td>{product.ram}</td></tr>
              <tr><th>Storage</th><td>{product.storage}</td></tr>
              <tr><th>Processor</th><td>{product.processor}</td></tr>
              <tr><th>Battery</th><td>{product.battery}</td></tr>
              <tr><th>Camera</th><td>{product.camera}</td></tr>
            </tbody>
          </table>

          <button className="btn btn-accent btn-lg mt-3" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
