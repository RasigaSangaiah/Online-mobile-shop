import React, { useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { userInfo, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: userInfo?.name || "",
    email: userInfo?.email || "",
    phone: userInfo?.phone || "",
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.put("/users/profile", formData);
      updateUser(data);
      toast.success("Profile updated!");
      setEditing(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow-sm">
            <h3 className="mb-4">My Profile</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  className="form-control"
                  value={formData.name}
                  disabled={!editing}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  value={formData.email}
                  disabled={!editing}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Mobile Number</label>
                <input
                  className="form-control"
                  value={formData.phone}
                  disabled={!editing}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              {editing ? (
                <button type="submit" className="btn btn-primary-custom w-100" disabled={loading}>
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              ) : (
                <button type="button" className="btn btn-accent w-100" onClick={() => setEditing(true)}>
                  Edit Profile
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
