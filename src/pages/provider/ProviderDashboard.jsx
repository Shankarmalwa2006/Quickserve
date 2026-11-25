import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  UserRound,
  LogOut,
  ClipboardList,
  Clock,
  CheckCircle,
  IndianRupee,
  ArrowUpRight,
  Home,
  Wrench,
} from "lucide-react";

import "./ProviderDashboard.css";
import "./ProviderServices.css";

const ProviderDashboard = ({ onLogout }) => {
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const savedUser = JSON.parse(
    localStorage.getItem("quickserve-user") || "null"
  );
  const providerName = savedUser?.full_name || "Provider";
  const providerInitial = providerName.charAt(0).toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(
      String(date).slice(0, 10) + "T00:00:00"
    );

    if (Number.isNaN(parsedDate.getTime())) {
      return String(date);
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("quickserve-token");

        if (!token) {
          setError("Please log in as a provider to view your dashboard.");
          setLoading(false);
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [bookingsRes, servicesRes] = await Promise.all([
          fetch("http://localhost:5000/api/provider/bookings", { headers }),
          fetch("http://localhost:5000/api/provider/services", { headers }),
        ]);

        const bookingsData = await bookingsRes.json();
        const servicesData = await servicesRes.json();

        if (!bookingsRes.ok) {
          throw new Error(
            bookingsData.message || "Failed to load provider bookings"
          );
        }

        if (!servicesRes.ok) {
          throw new Error(
            servicesData.message || "Failed to load provider services"
          );
        }

        setBookings(bookingsData.bookings || []);
        setServices(servicesData.services || []);
      } catch (err) {
        console.error("Dashboard load error:", err);
        setError(err.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // COMPUTE REAL STATS FROM MYSQL DATA
  const totalBookings = bookings.length;
  const pendingRequests = bookings.filter(
    (b) => (b.status || "Pending").toLowerCase() === "pending"
  ).length;
  const completedBookings = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "completed"
  );

  // Build price lookup map from provider's active services
  const priceByServiceName = {};
  services.forEach((srv) => {
    if (srv.service_name) {
      priceByServiceName[srv.service_name.trim().toLowerCase()] =
        Number(srv.price) || 0;
    }
  });

  const totalEarnings = completedBookings.reduce((sum, booking) => {
    const key = (booking.service_name || "").trim().toLowerCase();
    return sum + (priceByServiceName[key] || 0);
  }, 0);

  const stats = [
    {
      title: "Total Bookings",
      value: loading ? "..." : String(totalBookings).padStart(2, "0"),
      subtitle: `${services.length} active ${
        services.length === 1 ? "service" : "services"
      }`,
      icon: ClipboardList,
    },
    {
      title: "Pending Requests",
      value: loading ? "..." : String(pendingRequests).padStart(2, "0"),
      subtitle: "Awaiting your response",
      icon: Clock,
    },
    {
      title: "Completed Jobs",
      value: loading ? "..." : String(completedBookings.length).padStart(2, "0"),
      subtitle: "Successfully delivered",
      icon: CheckCircle,
    },
    {
      title: "Total Earnings",
      value: loading
        ? "..."
        : `₹${totalEarnings.toLocaleString("en-IN")}`,
      subtitle: "From completed bookings",
      icon: IndianRupee,
    },
  ];

  const recentBookings = bookings.slice(0, 4);

  return (
    <div className="provider-layout">
      {/* SIDEBAR */}
      <aside className="provider-sidebar">
        <h2 className="provider-logo">
          QuickServe<span>.</span>
        </h2>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="provider-nav">
          <a href="/provider/dashboard" className="active">
            <LayoutDashboard size={19} />
            Overview
          </a>

          <a href="/provider/my-services">
            <Wrench size={19} />
            My Services
          </a>

          <a href="/provider/add-service">
            Add Service
          </a>

          <a href="/">
            <Home size={19} />
            Home
          </a>

          <a href="/provider/bookings">
            <CalendarDays size={19} />
            My Bookings
          </a>

          <a href="/provider/profile">
            <UserRound size={19} />
            My Profile
          </a>
        </nav>

        <button className="provider-logout" onClick={onLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="provider-main">
        <header className="provider-header">
          <div>
            <p className="dashboard-greeting">PROVIDER PANEL</p>
            <h1>Dashboard Overview</h1>
            <p className="dashboard-subtitle">
              Manage your services and bookings in one place.
            </p>
          </div>

          <div className="provider-avatar" title={providerName}>
            {providerInitial}
          </div>
        </header>

        {/* WELCOME */}
        <section className="provider-welcome">
          <div>
            <p>Welcome back, {providerName} 👋</p>
            <h2>Ready for a productive day?</h2>
            <span>Here's what's happening with your business today.</span>
          </div>
        </section>

        {error && (
          <p className="booking-error" style={{ marginBottom: "16px" }}>
            {error}
          </p>
        )}

        {/* STATISTICS */}
        <section className="provider-stats">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="provider-stat-card" key={index}>
                <div className="stat-top">
                  <span>{item.title}</span>
                  <div className="stat-icon">
                    <Icon size={20} />
                  </div>
                </div>

                <h2>{item.value}</h2>
                <p>{item.subtitle}</p>
              </div>
            );
          })}
        </section>

        {/* RECENT BOOKINGS */}
        <section className="provider-bookings-section">
          <div className="section-heading">
            <div>
              <h2>Recent Bookings</h2>
              <p>Keep track of your latest service requests.</p>
            </div>

            <a href="/provider/bookings">
              View All <ArrowUpRight size={16} />
            </a>
          </div>

          {loading ? (
            <p>Loading recent bookings...</p>
          ) : recentBookings.length === 0 ? (
            <div className="provider-empty-state">
              <CalendarDays size={35} />
              <h3>Booking activity will appear here</h3>
              <p>Your recent customer bookings will be displayed here.</p>
            </div>
          ) : (
            <div className="bookings-list">
              {recentBookings.map((booking) => (
                <div className="booking-card" key={booking.id}>
                  <h3>{booking.service_name}</h3>
                  <p>
                    <strong>Customer:</strong> {booking.customer_name}
                  </p>
                  <p>
                    <strong>Date:</strong> {formatDate(booking.booking_date)}
                  </p>
                  <p>
                    <strong>Time:</strong>{" "}
                    {booking.booking_time || "Not specified"}
                  </p>
                  <p>
                    <strong>Status:</strong> {booking.status}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default ProviderDashboard;