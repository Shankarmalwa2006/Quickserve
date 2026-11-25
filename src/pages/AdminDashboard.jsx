import React, { useEffect, useState } from "react";
import {
  Users,
  Briefcase,
  ClipboardList,
  Wrench,
  Search,
  ShieldCheck,
  CheckCircle2,
  Hourglass,
  XCircle,
} from "lucide-react";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState("bookings");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError("");
      const token = localStorage.getItem("quickserve-token");
      const headers = { Authorization: `Bearer ${token}` };

      const [usersRes, bookingsRes, servicesRes] = await Promise.all([
        fetch("http://localhost:5000/api/admin/users", { headers }),
        fetch("http://localhost:5000/api/admin/bookings", { headers }),
        fetch("http://localhost:5000/api/admin/services", { headers }),
      ]);

      const [usersData, bookingsData, servicesData] = await Promise.all([
        usersRes.json(),
        bookingsRes.json(),
        servicesRes.json(),
      ]);

      if (!usersRes.ok) throw new Error(usersData.message || "Failed to load users");
      if (!bookingsRes.ok) throw new Error(bookingsData.message || "Failed to load bookings");
      if (!servicesRes.ok) throw new Error(servicesData.message || "Failed to load services");

      setUsers(usersData.users || []);
      setBookings(bookingsData.bookings || []);
      setServices(servicesData.services || []);
    } catch (err) {
      console.error("Admin dashboard error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      setUpdatingId(bookingId);
      const token = localStorage.getItem("quickserve-token");

      const res = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update status");

      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    const parsed = new Date(String(dateStr).slice(0, 10) + "T00:00:00");
    if (Number.isNaN(parsed.getTime())) return String(dateStr);
    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const customersCount = users.filter((u) => u.role === "customer").length;
  const providersCount = users.filter((u) => u.role === "provider").length;

  const query = searchTerm.toLowerCase().trim();

  const filteredBookings = bookings.filter(
    (b) =>
      b.service_name?.toLowerCase().includes(query) ||
      b.customer_name?.toLowerCase().includes(query) ||
      b.provider_name?.toLowerCase().includes(query) ||
      String(b.id).includes(query)
  );

  const filteredUsers = users.filter(
    (u) =>
      u.full_name?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      u.role?.toLowerCase().includes(query)
  );

  const filteredServices = services.filter(
    (s) =>
      (s.name || s.service_name || "").toLowerCase().includes(query) ||
      (s.category || "").toLowerCase().includes(query) ||
      (s.provider_name || "").toLowerCase().includes(query)
  );

  if (loading) {
    return (
      <div className="booking-history-page">
        <div className="history-loading">
          <div className="history-spinner"></div>
          <p>Loading Admin Control Center...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="booking-history-page">
        <div className="history-message">
          <XCircle size={38} />
          <h2>Admin Access Error</h2>
          <p>{error}</p>
          <button onClick={fetchAdminData}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-history-page">
      <div className="history-container">
        {/* HEADER */}
        <div className="history-header">
          <div>
            <span className="history-eyebrow">PLATFORM ADMINISTRATION</span>
            <h1>Admin Dashboard</h1>
            <p>Monitor users, service providers, catalog listings, and bookings.</p>
          </div>
          <div className="history-header-icon">
            <ShieldCheck size={30} />
          </div>
        </div>

        {/* OVERVIEW STATS */}
        <div className="history-stats">
          <div className="history-stat-card">
            <div className="stat-icon blue">
              <Users size={22} />
            </div>
            <div>
              <span>Customers</span>
              <h2>{customersCount}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="stat-icon orange">
              <Briefcase size={22} />
            </div>
            <div>
              <span>Providers</span>
              <h2>{providersCount}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="stat-icon green">
              <Wrench size={22} />
            </div>
            <div>
              <span>Active Services</span>
              <h2>{services.length}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="stat-icon blue">
              <ClipboardList size={22} />
            </div>
            <div>
              <span>Total Bookings</span>
              <h2>{bookings.length}</h2>
            </div>
          </div>
        </div>

        {/* TABS & SEARCH BAR */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              className={`button ${activeTab === "bookings" ? "button-primary" : ""}`}
              onClick={() => setActiveTab("bookings")}
            >
              Bookings ({bookings.length})
            </button>
            <button
              type="button"
              className={`button ${activeTab === "users" ? "button-primary" : ""}`}
              onClick={() => setActiveTab("users")}
            >
              Users & Providers ({users.length})
            </button>
            <button
              type="button"
              className={`button ${activeTab === "services" ? "button-primary" : ""}`}
              onClick={() => setActiveTab("services")}
            >
              Services ({services.length})
            </button>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border-color, #cbd5e1)",
              minWidth: "250px",
            }}
          >
            <Search size={16} />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                background: "transparent",
                width: "100%",
                color: "inherit",
              }}
            />
          </div>
        </div>

        {/* TAB 1: BOOKINGS */}
        {activeTab === "bookings" && (
          <div className="history-booking-list">
            {filteredBookings.length === 0 ? (
              <p>No matching bookings found.</p>
            ) : (
              filteredBookings.map((booking) => {
                const statusLower = (booking.status || "Pending").toLowerCase();
                return (
                  <div className="history-booking-card" key={booking.id}>
                    <div className="booking-card-top">
                      <div className="booking-service-info">
                        <div className="service-icon">
                          <ClipboardList size={22} />
                        </div>
                        <div>
                          <h3>
                            #{booking.id} — {booking.service_name}
                          </h3>
                          <span>
                            Customer: <strong>{booking.customer_name}</strong> ({booking.phone}) • Provider:{" "}
                            <strong>{booking.provider_name || `#${booking.provider_id}`}</strong>
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span className={`booking-status ${statusLower}`}>
                          {statusLower === "completed" || statusLower === "confirmed" ? (
                            <CheckCircle2 size={15} />
                          ) : statusLower === "cancelled" ? (
                            <XCircle size={15} />
                          ) : (
                            <Hourglass size={15} />
                          )}
                          {booking.status || "Pending"}
                        </span>

                        <select
                          value={booking.status || "Pending"}
                          disabled={updatingId === booking.id}
                          onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                          style={{
                            padding: "6px 10px",
                            borderRadius: "8px",
                            border: "1px solid var(--border-color, #cbd5e1)",
                            cursor: "pointer",
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>

                    <div className="booking-card-footer" style={{ marginTop: "10px" }}>
                      <span>
                        Scheduled: <strong>{formatDate(booking.booking_date)}</strong> at{" "}
                        <strong>{booking.booking_time || "Flexible"}</strong>
                      </span>
                      <span>Address: {booking.address}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: USERS & PROVIDERS */}
        {activeTab === "users" && (
          <div className="history-booking-list">
            {filteredUsers.length === 0 ? (
              <p>No matching users found.</p>
            ) : (
              filteredUsers.map((u) => (
                <div className="history-booking-card" key={u.id}>
                  <div className="booking-card-top">
                    <div className="booking-service-info">
                      <div className="service-icon">
                        {u.role === "provider" ? <Briefcase size={21} /> : <Users size={21} />}
                      </div>
                      <div>
                        <h3>
                          {u.full_name} <small style={{ opacity: 0.7 }}>#{u.id}</small>
                        </h3>
                        <span>
                          {u.email} • {u.phone || "No phone"}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`booking-status ${
                        u.role === "admin"
                          ? "completed"
                          : u.role === "provider"
                          ? "confirmed"
                          : "pending"
                      }`}
                    >
                      {u.role?.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: SERVICES */}
        {activeTab === "services" && (
          <div className="history-booking-list">
            {filteredServices.length === 0 ? (
              <p>No matching services found.</p>
            ) : (
              filteredServices.map((srv) => (
                <div className="history-booking-card" key={srv.id}>
                  <div className="booking-card-top">
                    <div className="booking-service-info">
                      <div className="service-icon">
                        <Wrench size={21} />
                      </div>
                      <div>
                        <h3>{srv.name || srv.service_name}</h3>
                        <span>
                          Category: <strong>{srv.category || "General"}</strong> • Provider:{" "}
                          <strong>{srv.provider_name || `#${srv.provider_id}`}</strong>
                        </span>
                      </div>
                    </div>

                    <span style={{ fontWeight: 700, fontSize: "1.05rem" }}>
                      ₹{srv.price}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;