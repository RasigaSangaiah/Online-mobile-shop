import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card product-card">
        <img src={product.image} alt={product.name} className="card-img-top" />
        <div className="card-body d-flex flex-column">
          <span className="badge bg-secondary align-self-start mb-1">{product.brand}</span>
          <h6 className="card-title">{product.name}</h6>
          <p className="small text-muted mb-1">{product.ram} RAM | {product.storage}</p>
          <p className="mb-1">⭐ {product.rating}</p>
          <h5 className="text-primary mb-2">₹{product.price.toLocaleString()}</h5>
          <Link to={`/products/${product._id}`} className="btn btn-primary-custom mt-auto">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
