import React, { useEffect, useState } from "react";
import { UserRound, Mail, Phone, ShieldCheck, Save, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const Profile = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "customer",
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
          setError("Please log in to view your profile.");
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
          role: data.user.role || "customer",
        });
      } catch (err) {
        console.error("Profile fetch error:", err);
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

      setMessage("Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Unable to save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      className="bookings-page"
      style={{ maxWidth: "720px", margin: "40px auto", padding: "0 20px" }}
    >
      <div className="section-heading" style={{ marginBottom: "24px" }}>
        <div>
          <span className="section-eyebrow">ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>Manage your personal details and contact information.</p>
        </div>

        <Link to="/my-bookings" className="button provider-secondary-btn">
          <CalendarDays size={17} />
          My Bookings
        </Link>
      </div>

      {loading ? (
        <p>Loading profile...</p>
      ) : (
        <div
          className="booking-card"
          style={{ padding: "28px", borderRadius: "16px" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
              paddingBottom: "20px",
              borderBottom: "1px solid var(--border-color, #e5e7eb)",
            }}
          >
            <div
              className="provider-avatar"
              style={{
                width: "56px",
                height: "56px",
                fontSize: "22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {(formData.full_name || "U").charAt(0).toUpperCase()}
            </div>

            <div>
              <h3 style={{ margin: 0 }}>{formData.full_name || "Customer"}</h3>
              <p style={{ margin: "4px 0 0", opacity: 0.75, fontSize: "14px" }}>
                <ShieldCheck
                  size={15}
                  style={{ verticalAlign: "middle", marginRight: "5px" }}
                />
                Account Role:{" "}
                <strong style={{ textTransform: "capitalize" }}>
                  {formData.role}
                </strong>
              </p>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <label>
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <UserRound size={16} /> Full Name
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
                <Mail size={16} /> Email Address (Cannot be changed)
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
                <Phone size={16} /> Phone Number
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
    </section>
  );
};

export default Profile;