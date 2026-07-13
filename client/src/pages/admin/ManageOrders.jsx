import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import Spinner from "../../components/Spinner";

const STATUS_OPTIONS = ["Pending", "Processing", "Shipped", "Delivered"];

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/orders");
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
      toast.success("Order status updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="container my-4">
      <h3 className="mb-4">Manage Orders</h3>
      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Products</th>
              <th>Total</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order.userId?.name || "N/A"}<br /><small className="text-muted">{order.userId?.email}</small></td>
                <td>
                  {order.products.map((p, idx) => (
                    <div key={idx} className="small">{p.name} x{p.quantity}</div>
                  ))}
                </td>
                <td>₹{order.totalAmount.toLocaleString()}</td>
                <td>{new Date(order.orderDate).toLocaleDateString()}</td>
                <td>
                  <select
                    className="form-select form-select-sm"
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageOrders;
