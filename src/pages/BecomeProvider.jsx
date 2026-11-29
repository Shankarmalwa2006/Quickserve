import {
  BriefcaseBusiness,
  Users,
  TrendingUp,
  Wallet,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import "./InfoPages.css";

function BecomeProvider({ openAuth }) {
  const benefits = [
    {
      icon: Users,
      title: "Get More Local Customers",
      description:
        "Receive direct booking requests from households in your service area without spending on ads.",
    },
    {
      icon: TrendingUp,
      title: "Manage Everything in One Dashboard",
      description:
        "Add or update your services, accept or complete bookings, and track your performance live.",
    },
    {
      icon: Wallet,
      title: "Grow Your Earnings",
      description:
        "Set your own transparent starting prices, build high ratings, and turn one-time jobs into repeat clients.",
    },
  ];

  const requirements = [
    "Create your provider account with basic contact details",
    "List your services, categories, areas, and starting prices",
    "Accept incoming bookings and update job status live",
    "Deliver quality work and build verified 5-star reviews",
  ];

  return (
    <main className="info-page">
      <section className="info-hero">
        <span className="info-badge">
          <BriefcaseBusiness size={15} />
          Partner With QuickServe
        </span>
        <h1>
          Become a <span>Service Provider</span>
        </h1>
        <p className="info-subtitle">
          Are you a skilled plumber, electrician, cleaner, or technician? Join
          QuickServe and connect with local customers ready to book.
        </p>
        <div className="info-hero-actions">
          <button
            type="button"
            className="button button-primary"
            onClick={() => openAuth("signup", "provider")}
          >
            Register as a Provider <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="benefits-grid">
        {benefits.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="benefit-card">
              <div className="info-icon-box">
                <Icon size={24} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          );
        })}
      </section>

      <section className="info-banner">
        <div className="info-banner-text">
          <span className="info-banner-eyebrow">HOW TO GET STARTED</span>
          <h2>Start Receiving Bookings in Minutes</h2>
          <ul className="info-checklist">
            {requirements.map((point) => (
              <li key={point}>
                <CheckCircle2 size={18} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="button button-primary"
          onClick={() => openAuth("signup", "provider")}
        >
          Join Now <ArrowRight size={18} />
        </button>
      </section>
    </main>
  );
}

export default BecomeProvider;