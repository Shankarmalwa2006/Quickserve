import React, { useEffect, useState } from "react";
import {
  CreditCard,
  Upload,
  CheckCircle,
  Clock,
  XCircle,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import "./PaymentSettings.css";

const API_BASE = "http://localhost:5000/api";

const PaymentSettings = () => {
  const [formData, setFormData] = useState({
    upi_id: "",
    account_holder_name: "",
    account_number_last4: "",
    ifsc_code: "",
  });

  const [qrFile, setQrFile] = useState(null);
  const [qrPreview, setQrPreview] = useState(null);
  const [savedDetails, setSavedDetails] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const token = localStorage.getItem("quickserve-token");

  // Fetch existing payment details + protected QR image on load
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await fetch(`${API_BASE}/payments/provider/settings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.success && data.paymentDetails) {
          const d = data.paymentDetails;
          setSavedDetails(d);
          setFormData({
            upi_id: d.upi_id || "",
            account_holder_name: d.account_holder_name || "",
            account_number_last4: d.account_number_last4 || "",
            ifsc_code: d.ifsc_code || "",
          });

          // Fetch protected QR image using Bearer token
          if (d.qr_code_path) {
            const imgRes = await fetch(
              `${API_BASE}/payments/provider/qr/${d.provider_id}`,
              { headers: { Authorization: `Bearer ${token}` } }
            );
            if (imgRes.ok) {
              const blob = await imgRes.blob();
              setQrPreview(URL.createObjectURL(blob));
            }
          }
        }
      } catch (err) {
        console.error("Failed to load payment settings:", err);
        setMessage({
          type: "error",
          text: "Unable to load payment settings. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchSettings();
    else setLoading(false);
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "ifsc_code" ? value.toUpperCase() : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage({
        type: "error",
        text: "Only JPG, PNG, and WEBP images are allowed.",
      });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage({
        type: "error",
        text: "QR image must be smaller than 2 MB.",
      });
      return;
    }

    setQrFile(file);
    setQrPreview(URL.createObjectURL(file));
    setMessage({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const payload = new FormData();
      payload.append("upi_id", formData.upi_id.trim());
      if (formData.account_holder_name.trim()) {
        payload.append(
          "account_holder_name",
          formData.account_holder_name.trim()
        );
      }
      if (formData.account_number_last4.trim()) {
        payload.append(
          "account_number_last4",
          formData.account_number_last4.trim()
        );
      }
      if (formData.ifsc_code.trim()) {
        payload.append("ifsc_code", formData.ifsc_code.trim().toUpperCase());
      }
      if (qrFile) {
        payload.append("qr_code", qrFile);
      }

      const res = await fetch(`${API_BASE}/payments/provider/settings`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: payload,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setMessage({
          type: "error",
          text: data.message || "Failed to save payment settings.",
        });
      } else {
        setSavedDetails(data.paymentDetails);
        setQrFile(null);
        setMessage({
          type: "success",
          text: data.message || "Payment settings saved successfully!",
        });
      }
    } catch (err) {
      console.error("Save payment settings error:", err);
      setMessage({
        type: "error",
        text: "Network error while saving payment settings.",
      });
    } finally {
      setSaving(false);
    }
  };

  const renderStatusBadge = () => {
    if (!savedDetails) return null;
    const status = savedDetails.verification_status;

    if (status === "verified") {
      return (
        <span className="ps-badge ps-badge-verified">
          <CheckCircle size={16} /> Verified for Payouts
        </span>
      );
    }
    if (status === "rejected") {
      return (
        <span className="ps-badge ps-badge-rejected">
          <XCircle size={16} /> Rejected — Action Required
        </span>
      );
    }
    return (
      <span className="ps-badge ps-badge-pending">
        <Clock size={16} /> Pending Admin Verification
      </span>
    );
  };

  if (loading) {
    return (
      <div className="ps-container">
        <p className="ps-loading">Loading payment settings...</p>
      </div>
    );
  }

  return (
    <div className="ps-container">
      <div className="ps-header">
        <div>
          <h2 className="ps-title">
            <CreditCard size={24} /> Payment & Payout Settings
          </h2>
          <p className="ps-subtitle">
            Configure your UPI ID, bank details, and QR code to receive
            settlements after dual service completion.
          </p>
        </div>
        {renderStatusBadge()}
      </div>

      {savedDetails?.verification_status === "rejected" &&
        savedDetails?.rejection_reason && (
          <div className="ps-alert ps-alert-error">
            <AlertCircle size={18} />
            <div>
              <strong>Rejection Reason:</strong> {savedDetails.rejection_reason}
            </div>
          </div>
        )}

      {message.text && (
        <div
          className={`ps-alert ${
            message.type === "success" ? "ps-alert-success" : "ps-alert-error"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle size={18} />
          ) : (
            <AlertCircle size={18} />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form className="ps-form" onSubmit={handleSubmit}>
        <div className="ps-grid">
          <div className="ps-field">
            <label htmlFor="upi_id">UPI ID *</label>
            <input
              id="upi_id"
              name="upi_id"
              type="text"
              placeholder="e.g. yourname@okhdfcbank"
              value={formData.upi_id}
              onChange={handleChange}
              required
            />
          </div>

          <div className="ps-field">
            <label htmlFor="account_holder_name">Account Holder Name</label>
            <input
              id="account_holder_name"
              name="account_holder_name"
              type="text"
              placeholder="Full name as per bank account"
              value={formData.account_holder_name}
              onChange={handleChange}
            />
          </div>

          <div className="ps-field">
            <label htmlFor="account_number_last4">
              Account Number (Last 4 Digits)
            </label>
            <input
              id="account_number_last4"
              name="account_number_last4"
              type="text"
              maxLength={4}
              placeholder="e.g. 4321"
              value={formData.account_number_last4}
              onChange={handleChange}
            />
          </div>

          <div className="ps-field">
            <label htmlFor="ifsc_code">IFSC Code</label>
            <input
              id="ifsc_code"
              name="ifsc_code"
              type="text"
              maxLength={11}
              placeholder="e.g. HDFC0001234"
              value={formData.ifsc_code}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="ps-qr-section">
          <label className="ps-qr-label">
            Provider UPI QR Code (JPG, PNG, WEBP — Max 2 MB)
          </label>
          <div className="ps-qr-box">
            {qrPreview ? (
              <img
                src={qrPreview}
                alt="Provider UPI QR Preview"
                className="ps-qr-preview"
              />
            ) : (
              <div className="ps-qr-placeholder">
                <Upload size={28} />
                <span>No QR uploaded yet</span>
              </div>
            )}

            <div className="ps-qr-actions">
              <label htmlFor="qr_code_input" className="ps-upload-btn">
                <Upload size={16} />{" "}
                {qrPreview ? "Change QR Code" : "Upload QR Code"}
              </label>
              <input
                id="qr_code_input"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                hidden
              />
              <p className="ps-note">
                <ShieldCheck size={14} /> Customers pay QuickServe securely via
                Razorpay. Your UPI/QR profile is used only for verified
                settlement payouts.
              </p>
            </div>
          </div>
        </div>

        <button type="submit" className="ps-submit-btn" disabled={saving}>
          {saving ? "Saving..." : "Save & Submit for Verification"}
        </button>
      </form>
    </div>
  );
};

export default PaymentSettings;