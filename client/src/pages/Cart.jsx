import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";
import api from "../services/api";
import Spinner from "../components/Spinner";

const Cart = () => {
  const { cartItems, fetchCart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchCart();
      setLoading(false);
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = cartItems.reduce((sum, item) => sum + (item.productId?.price || 0) * item.quantity, 0);

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      await api.post("/orders");
      clearCart();
      toast.success("Order placed successfully!");
      navigate("/my-orders");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <Spinner />;

  if (cartItems.length === 0) {
    return (
      <div className="container my-5 text-center">
        <h4>Your cart is empty</h4>
        <Link to="/products" className="btn btn-primary-custom mt-3">Browse Mobiles</Link>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <h3 className="mb-4">My Cart</h3>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item._id}>
                <td className="d-flex align-items-center gap-2">
                  <img src={item.productId?.image} alt="" style={{ width: 60, height: 60, objectFit: "contain" }} />
                  {item.productId?.name}
                </td>
                <td>₹{item.productId?.price?.toLocaleString()}</td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => item.quantity > 1 && updateQuantity(item._id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>₹{((item.productId?.price || 0) * item.quantity).toLocaleString()}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="d-flex justify-content-end">
        <div className="card p-3" style={{ minWidth: 300 }}>
          <h5 className="d-flex justify-content-between">
            <span>Total:</span> <span>₹{total.toLocaleString()}</span>
          </h5>
          <button className="btn btn-accent mt-2" onClick={handlePlaceOrder} disabled={placing}>
            {placing ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
