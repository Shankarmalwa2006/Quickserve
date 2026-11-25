import React, { useEffect, useState } from "react";
import { UserRound, Mail, Phone, BriefcaseBusiness, Save } from "lucide-react";
import ProviderLayout from "../../Components/provider/ProviderLayout";
import "./ProviderDashboard.css";

const ProviderProfile = ({ onLogout, user, setUser }) => {
  const [formData, setFormData] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "provider",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("quickserve-token");
        if (!token) {
          setError("Please log in as a provider to view your profile.");
          setLoading(false);
          return;
        }

        const response = await fetch("http://localhost:5000/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load profile");
        }

        setFormData({
          full_name: data.user.full_name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          role: data.user.role || "provider",
        });
      } catch (err) {
        console.error("Provider profile fetch error:", err);
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const token = localStorage.getItem("quickserve-token");

      const response = await fetch("http://localhost:5000/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: formData.full_name,
          phone: formData.phone,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update profile");
      }

      const updatedUser = {
        ...(user || {}),
        id: data.user.id,
        full_name: data.user.full_name,
        email: data.user.email,
        phone: data.user.phone,
        role: data.user.role,
      };
      localStorage.setItem("quickserve-user", JSON.stringify(updatedUser));
      if (setUser) setUser(updatedUser);

      setMessage("Provider profile updated successfully!");
    } catch (err) {
      console.error("Provider profile update error:", err);
      setError(err.message || "Unable to save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProviderLayout onLogout={onLogout}>
      <header className="provider-header">
        <div>
          <p className="dashboard-greeting">PROVIDER PANEL</p>
          <h1>My Profile</h1>
          <p className="dashboard-subtitle">
            View and update your provider account information.
          </p>
        </div>

        <div className="provider-avatar">
          {(formData.full_name || "P").charAt(0).toUpperCase()}
        </div>
      </header>

      {loading ? (
        <p>Loading provider profile...</p>
      ) : (
        <div
          className="booking-card"
          style={{ maxWidth: "640px", padding: "28px", borderRadius: "16px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              marginBottom: "22px",
              paddingBottom: "18px",
              borderBottom: "1px solid var(--border-color, #e5e7eb)",
            }}
          >
            <div className="stat-icon">
              <BriefcaseBusiness size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0 }}>{formData.full_name}</h3>
              <p style={{ margin: "4px 0 0", opacity: 0.75, fontSize: "14px" }}>
                Verified QuickServe Service Provider
              </p>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <label>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <UserRound size={16} /> Full Name / Provider Name
              </span>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) =>
                  setFormData({ ...formData, full_name: e.target.value })
                }
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Mail size={16} /> Registered Email
              </span>
              <input
                type="email"
                value={formData.email}
                disabled
                style={{ opacity: 0.7, cursor: "not-allowed" }}
              />
            </label>

            <label>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Phone size={16} /> Contact Phone Number
              </span>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                required
              />
            </label>

            {error && (
              <p className="booking-error" style={{ marginTop: "8px" }}>
                {error}
              </p>
            )}

            {message && (
              <div className="booking-message" role="status">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="button button-primary booking-submit"
              disabled={saving}
            >
              <Save size={18} />
              {saving ? "Saving Changes..." : "Save Profile Changes"}
            </button>
          </form>
        </div>
      )}
    </ProviderLayout>
  );
};

export default ProviderProfile;