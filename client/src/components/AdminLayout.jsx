import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/admin/dashboard", label: "📊 Dashboard" },
  { to: "/admin/products", label: "📦 Manage Products" },
  { to: "/admin/orders", label: "🧾 Manage Orders" },
  { to: "/admin/users", label: "👥 Manage Users" },
];

const AdminLayout = () => {
  const location = useLocation();

  return (
    <div className="container-fluid my-4">
      <div className="row">
        <div className="col-md-3 col-lg-2 mb-4">
          <div className="card p-3">
            <h6 className="mb-3">Admin Panel</h6>
            <div className="d-flex flex-column gap-2">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`btn btn-sm text-start ${
                    location.pathname.startsWith(l.to) ? "btn-primary-custom" : "btn-outline-secondary"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="col-md-9 col-lg-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
