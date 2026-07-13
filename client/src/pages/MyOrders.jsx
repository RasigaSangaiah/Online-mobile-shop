import React, { useEffect, useState } from "react";
import api from "../services/api";
import Spinner from "../components/Spinner";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders");
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Spinner />;

  return (
    <div className="container my-4">
      <h3 className="mb-4">My Orders</h3>
      {orders.length === 0 ? (
        <p className="text-muted">You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="card mb-3 p-3">
            <div className="d-flex justify-content-between flex-wrap mb-2">
              <div>
                <strong>Order ID:</strong> {order._id}
                <br />
                <strong>Date:</strong> {new Date(order.orderDate).toLocaleDateString()}
              </div>
              <span className={`badge status-badge-${order.status} align-self-start`}>{order.status}</span>
            </div>
            <table className="table table-sm mb-2">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {order.products.map((p, idx) => (
                  <tr key={idx}>
                    <td>{p.name}</td>
                    <td>{p.quantity}</td>
                    <td>₹{p.price.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h6 className="text-end">Total: ₹{order.totalAmount.toLocaleString()}</h6>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
