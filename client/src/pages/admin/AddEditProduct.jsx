import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";
import Spinner from "../../components/Spinner";

const emptyForm = {
  name: "",
  brand: "",
  price: "",
  ram: "",
  storage: "",
  processor: "",
  battery: "",
  camera: "",
  description: "",
  image: "",
};

const AddEditProduct = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        try {
          const { data } = await api.get(`/products/${id}`);
          setFormData({ ...data, price: data.price.toString() });
        } catch (error) {
          toast.error("Could not load product");
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);

  const validate = () => {
    const errs = {};
    ["name", "brand", "price", "ram", "storage", "processor", "battery", "camera", "description", "image"].forEach(
      (field) => {
        if (!formData[field]) errs[field] = "This field is required";
      }
    );
    if (formData.price && isNaN(Number(formData.price))) errs.price = "Price must be a number";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    const payload = { ...formData, price: Number(formData.price) };

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, payload);
        toast.success("Product updated");
      } else {
        await api.post("/products", payload);
        toast.success("Product added");
      }
      navigate("/admin/products");
    } catch (error) {
      toast.error(error.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  const fields = [
    { key: "name", label: "Product Name" },
    { key: "brand", label: "Brand" },
    { key: "price", label: "Price (₹)" },
    { key: "ram", label: "RAM" },
    { key: "storage", label: "Storage" },
    { key: "processor", label: "Processor" },
    { key: "battery", label: "Battery" },
    { key: "camera", label: "Camera" },
    { key: "image", label: "Image URL" },
  ];

  return (
    <div className="container my-4">
      <h3 className="mb-4">{isEdit ? "Edit Product" : "Add New Product"}</h3>
      <div className="card p-4">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row">
            {fields.map((f) => (
              <div className="col-md-6 mb-3" key={f.key}>
                <label className="form-label">{f.label}</label>
                <input
                  className={`form-control ${errors[f.key] ? "is-invalid" : ""}`}
                  value={formData[f.key]}
                  onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                />
                {errors[f.key] && <div className="invalid-feedback">{errors[f.key]}</div>}
              </div>
            ))}
            <div className="col-12 mb-3">
              <label className="form-label">Description</label>
              <textarea
                className={`form-control ${errors.description ? "is-invalid" : ""}`}
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              {errors.description && <div className="invalid-feedback">{errors.description}</div>}
            </div>
          </div>
          <button type="submit" className="btn btn-primary-custom" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEditProduct;
