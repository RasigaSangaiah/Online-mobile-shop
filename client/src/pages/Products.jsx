import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import Spinner from "../components/Spinner";

const BRANDS = ["All", "Apple", "Samsung", "OnePlus", "Xiaomi", "Vivo", "Oppo", "Realme", "Motorola", "Nothing", "Google Pixel"];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const search = searchParams.get("search") || "";
  const brand = searchParams.get("brand") || "All";
  const sort = searchParams.get("sort") || "";

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products", {
        params: { search, brand: brand !== "All" ? brand : undefined, sort: sort || undefined },
      });
      setProducts(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [search, brand, sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateParam = (key, value) => {
    const params = Object.fromEntries(searchParams.entries());
    if (value) params[key] = value;
    else delete params[key];
    setSearchParams(params);
  };

  return (
    <div className="container my-4">
      <h3 className="mb-4">All Mobile Phones</h3>

      <div className="row mb-4">
        <div className="col-md-5 mb-2">
          <input
            className="form-control"
            placeholder="Search mobiles..."
            value={search}
            onChange={(e) => updateParam("search", e.target.value)}
          />
        </div>
        <div className="col-md-4 mb-2">
          <select className="form-select" value={brand} onChange={(e) => updateParam("brand", e.target.value)}>
            {BRANDS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3 mb-2">
          <select className="form-select" value={sort} onChange={(e) => updateParam("sort", e.target.value)}>
            <option value="">Sort by</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Spinner />
      ) : products.length === 0 ? (
        <p className="text-center text-muted my-5">No mobiles found matching your criteria.</p>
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

export default Products;
