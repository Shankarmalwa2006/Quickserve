import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Phone,
  ClipboardList,
  CheckCircle2,
  Hourglass,
  XCircle,
  ArrowRight,
  Wrench,
  Star,
} from "lucide-react";
import "./BookingHistory.css";

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [reviewedBookings, setReviewedBookings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  // Review form state
  const [activeReviewId, setActiveReviewId] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [commentText, setCommentText] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchBookingsAndReviews = async () => {
    try {
      const token = localStorage.getItem("quickserve-token");

      const [bookingsRes, reviewsRes] = await Promise.all([
        fetch("http://localhost:5000/api/bookings", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("http://localhost:5000/api/reviews"),
      ]);

      const bookingsData = await bookingsRes.json();
      if (!bookingsRes.ok) {
        throw new Error(bookingsData.message || "Failed to fetch bookings");
      }

      setBookings(bookingsData.bookings || []);

      if (reviewsRes.ok) {
        const reviewsData = await reviewsRes.json();
        const reviewedMap = {};
        (reviewsData.reviews || []).forEach((rev) => {
          reviewedMap[rev.booking_id] = rev;
        });
        setReviewedBookings(reviewedMap);
      }
    } catch (err) {
      console.error("History error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingsAndReviews();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );
    if (!confirmCancel) return;

    try {
      setCancellingId(bookingId);
      const token = localStorage.getItem("quickserve-token");

      const response = await fetch(
        `http://localhost:5000/api/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to cancel booking");
      }

      await fetchBookingsAndReviews();
    } catch (err) {
      alert(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  const openReviewBox = (bookingId) => {
    setActiveReviewId(bookingId);
    setRatingValue(5);
    setCommentText("");
  };

  const handleSubmitReview = async (e, bookingId) => {
    e.preventDefault();
    try {
      setSubmittingReview(true);
      const token = localStorage.getItem("quickserve-token");

      const response = await fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          booking_id: bookingId,
          rating: ratingValue,
          comment: commentText,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to submit review");
      }

      setActiveReviewId(null);
      setCommentText("");
      await fetchBookingsAndReviews();
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  const getStatus = (status) => {
    const value = (status || "Pending").toLowerCase();

    if (value === "completed") {
      return {
        className: "completed",
        icon: <CheckCircle2 size={15} />,
        label: "Completed",
      };
    }

    if (value === "confirmed") {
      return {
        className: "confirmed",
        icon: <CheckCircle2 size={15} />,
        label: "Confirmed",
      };
    }

    if (value === "cancelled") {
      return {
        className: "cancelled",
        icon: <XCircle size={15} />,
        label: "Cancelled",
      };
    }

    return {
      className: "pending",
      icon: <Hourglass size={15} />,
      label: "Pending",
    };
  };

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(String(date).slice(0, 10) + "T00:00:00");
    if (Number.isNaN(parsedDate.getTime())) {
      return String(date);
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(
    (b) => (b.status || "Pending").toLowerCase() === "pending"
  ).length;
  const completedBookings = bookings.filter(
    (b) => (b.status || "").toLowerCase() === "completed"
  ).length;

  if (loading) {
    return (
      <div className="booking-history-page">
        <div className="history-loading">
          <div className="history-spinner"></div>
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="booking-history-page">
        <div className="history-message">
          <XCircle size={38} />
          <h2>Unable to load bookings</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-history-page">
      <div className="history-container">
        <div className="history-header">
          <div>
            <span className="history-eyebrow">YOUR ACTIVITY</span>
            <h1>My Bookings</h1>
            <p>Keep track of your services and booking updates.</p>
          </div>

          <div className="history-header-icon">
            <ClipboardList size={30} />
          </div>
        </div>

        <div className="history-stats">
          <div className="history-stat-card">
            <div className="stat-icon blue">
              <ClipboardList size={22} />
            </div>
            <div>
              <span>Total Bookings</span>
              <h2>{totalBookings}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="stat-icon orange">
              <Hourglass size={22} />
            </div>
            <div>
              <span>Pending</span>
              <h2>{pendingBookings}</h2>
            </div>
          </div>

          <div className="history-stat-card">
            <div className="stat-icon green">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <span>Completed</span>
              <h2>{completedBookings}</h2>
            </div>
          </div>
        </div>

        <div className="history-section-heading">
          <div>
            <h2>Recent Bookings</h2>
            <p>Your service booking records</p>
          </div>

          <span className="booking-count">
            {totalBookings} {totalBookings === 1 ? "Booking" : "Bookings"}
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="history-empty">
            <div className="empty-icon">
              <Wrench size={35} />
            </div>
            <h2>No bookings yet</h2>
            <p>
              You haven't booked any services yet. Explore our services and book
              your first appointment!
            </p>
            <button onClick={() => (window.location.href = "/services")}>
              Explore Services <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <div className="history-booking-list">
            {bookings.map((booking) => {
              const status = getStatus(booking.status);
              const normalizedStatus = (booking.status || "Pending").toLowerCase();
              const isPending = normalizedStatus === "pending";
              const isCompleted = normalizedStatus === "completed";
              const existingReview = reviewedBookings[booking.id];

              return (
                <div className="history-booking-card" key={booking.id}>
                  <div className="booking-card-top">
                    <div className="booking-service-info">
                      <div className="service-icon">
                        <Wrench size={23} />
                      </div>

                      <div>
                        <h3>{booking.service_name}</h3>
                        <span>Booking ID: #{booking.id}</span>
                      </div>
                    </div>

                    <span className={`booking-status ${status.className}`}>
                      {status.icon}
                      {status.label}
                    </span>
                  </div>

                  <div className="booking-card-details">
                    <div className="booking-detail">
                      <CalendarDays size={18} />
                      <div>
                        <span>Booking Date</span>
                        <p>{formatDate(booking.booking_date)}</p>
                      </div>
                    </div>

                    <div className="booking-detail">
                      <Clock3 size={18} />
                      <div>
                        <span>Booking Time</span>
                        <p>{booking.booking_time || "Not specified"}</p>
                      </div>
                    </div>

                    <div className="booking-detail">
                      <Phone size={18} />
                      <div>
                        <span>Contact Number</span>
                        <p>{booking.phone}</p>
                      </div>
                    </div>

                    <div className="booking-detail address-detail">
                      <MapPin size={18} />
                      <div>
                        <span>Service Address</span>
                        <p>{booking.address}</p>
                      </div>
                    </div>
                  </div>

                  {/* Inline Review Form for Completed Bookings */}
                  {isCompleted && activeReviewId === booking.id && (
                    <form
                      onSubmit={(e) => handleSubmitReview(e, booking.id)}
                      style={{
                        marginTop: "14px",
                        padding: "14px",
                        borderRadius: "10px",
                        border: "1px solid var(--border-color, #e2e8f0)",
                        background: "var(--card-bg, rgba(0,0,0,0.02))",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "10px",
                        }}
                      >
                        <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                          Your Rating:
                        </span>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRatingValue(star)}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                              padding: "2px",
                              color: star <= ratingValue ? "#f59e0b" : "#94a3b8",
                            }}
                            aria-label={`Rate ${star} stars`}
                          >
                            <Star
                              size={20}
                              fill={star <= ratingValue ? "#f59e0b" : "none"}
                            />
                          </button>
                        ))}
                      </div>

                      <textarea
                        rows={2}
                        placeholder="Share your experience with this service (optional)..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "8px 10px",
                          borderRadius: "8px",
                          border: "1px solid var(--border-color, #cbd5e1)",
                          marginBottom: "10px",
                          fontFamily: "inherit",
                        }}
                      />

                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          type="submit"
                          className="button button-primary"
                          disabled={submittingReview}
                        >
                          {submittingReview ? "Submitting..." : "Submit Review"}
                        </button>
                        <button
                          type="button"
                          className="cancel-booking-btn"
                          onClick={() => setActiveReviewId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="booking-card-footer">
                    <span>
                      Customer: <strong>{booking.customer_name}</strong>
                    </span>

                    {isPending ? (
                      <button
                        className="cancel-booking-btn"
                        disabled={cancellingId === booking.id}
                        onClick={() => handleCancelBooking(booking.id)}
                      >
                        {cancellingId === booking.id
                          ? "Cancelling..."
                          : "Cancel Booking"}
                      </button>
                    ) : isCompleted ? (
                      existingReview ? (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            fontWeight: 600,
                            color: "#f59e0b",
                          }}
                        >
                          <Star size={16} fill="#f59e0b" /> Rated{" "}
                          {existingReview.rating}/5
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="button button-primary"
                          onClick={() => openReviewBox(booking.id)}
                        >
                          Rate Service
                        </button>
                      )
                    ) : (
                      <span className="booking-reference">
                        QuickServe Booking
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;