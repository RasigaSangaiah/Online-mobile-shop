import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Spinner from "../../components/Spinner";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/users/stats");
        setStats(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Spinner />;

  const cards = [
    { label: "Total Users", value: stats.totalUsers, color: "#0d3b66" },
    { label: "Total Products", value: stats.totalProducts, color: "#ee6c4d" },
    { label: "Total Orders", value: stats.totalOrders, color: "#5cb85c" },
    { label: "Total Revenue", value: `₹${stats.totalRevenue.toLocaleString()}`, color: "#5bc0de" },
  ];

  return (
    <div className="container my-4">
      <h3 className="mb-4">Admin Dashboard</h3>
      <div className="row">
        {cards.map((c) => (
          <div className="col-md-3 col-sm-6 mb-4" key={c.label}>
            <div className="dashboard-card" style={{ backgroundColor: c.color }}>
              <p className="mb-1">{c.label}</p>
              <h3 className="mb-0">{c.value}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
