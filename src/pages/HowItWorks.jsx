import { Link } from "react-router-dom";
import {
  Search,
  UserCheck,
  CalendarCheck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Star,
  Wrench,
  HelpCircle,
  BriefcaseBusiness,
} from "lucide-react";
import "./InfoPages.css";

function HowItWorks() {
  const customerSteps = [
    {
      step: "01",
      icon: Search,
      title: "Search Your Service",
      description:
        "Browse categories or search by service name and your local area to find exactly what your home needs.",
    },
    {
      step: "02",
      icon: UserCheck,
      title: "Compare Verified Pros",
      description:
        "Check upfront starting prices, service areas, and genuine ratings submitted by verified customers.",
    },
    {
      step: "03",
      icon: CalendarCheck,
      title: "Book & Track Live",
      description:
        "Select your preferred date and submit your request. Track live status updates from Pending to Completed.",
    },
    {
      step: "04",
      icon: CheckCircle2,
      title: "Get It Done & Rate",
      description:
        "Your provider arrives and completes the job. Share your rating and review to help other neighbours.",
    },
  ];

  const providerSteps = [
    {
      step: "01",
      title: "Create Provider Account",
      description: "Sign up as a service provider and set up your profile in minutes.",
    },
    {
      step: "02",
      title: "List Your Services",
      description: "Add your service categories, starting prices, and local areas you cover.",
    },
    {
      step: "03",
      title: "Accept & Complete Jobs",
      description: "Manage incoming bookings from your dashboard, update status live, and earn reviews.",
    },
  ];

  const guarantees = [
    {
      icon: ShieldCheck,
      title: "Verified Local Talent",
      description: "Providers are tied to real accounts and transparent service histories.",
    },
    {
      icon: Star,
      title: "100% Authentic Reviews",
      description: "Ratings can only be submitted after a booking is marked Completed.",
    },
    {
      icon: Wrench,
      title: "Clear Starting Prices",
      description: "See the base price before you book—no hidden platform surprises.",
    },
  ];

  const faqs = [
    {
      q: "Do I need an account to book a service?",
      a: "Yes, creating a free customer account lets you track your booking status live and leave verified reviews after completion.",
    },
    {
      q: "How do I know if my booking is confirmed?",
      a: "Open the 'My Bookings' page anytime to see real-time status updates (Pending, Confirmed, Completed, or Cancelled).",
    },
    {
      q: "When can I rate a service provider?",
      a: "Once the provider marks your booking as Completed, the rating option unlocks automatically in your Booking History.",
    },
  ];

  return (
    <main className="info-page">
      {/* HERO */}
      <section className="info-hero">
        <span className="info-badge">
          <Clock size={15} />
          Simple 4-Step Process
        </span>
        <h1>
          How <span>QuickServe</span> Works
        </h1>
        <p className="info-subtitle">
          From finding a trusted local professional to getting the job done at
          your doorstep — everything takes just a few clicks.
        </p>
      </section>

      {/* CUSTOMER 4-STEP FLOW */}
      <section className="steps-grid">
        {customerSteps.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.step} className="step-card">
              <span className="step-number">{item.step}</span>
              <div className="info-icon-box">
                <Icon size={24} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          );
        })}
      </section>

      {/* FOR PROVIDERS SECTION */}
      <section className="info-subsection">
        <div className="info-section-header">
          <span className="info-badge">
            <BriefcaseBusiness size={15} />
            For Service Professionals
          </span>
          <h2>How It Works for Providers</h2>
        </div>

        <div className="benefits-grid">
          {providerSteps.map((item) => (
            <article key={item.step} className="step-card">
              <span className="step-number">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TRUST GUARANTEES */}
      <section className="info-subsection">
        <div className="info-section-header">
          <h2>Built on Trust & Transparency</h2>
        </div>

        <div className="benefits-grid">
          {guarantees.map((item) => {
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
        </div>
      </section>

      {/* FAQS */}
      <section className="info-subsection">
        <div className="info-section-header">
          <span className="info-badge">
            <HelpCircle size={15} />
            Quick Answers
          </span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((item) => (
            <div key={item.q} className="faq-card">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM URGENT HELP CTA */}
      <section className="info-banner">
        <div className="info-banner-text">
          <span className="info-banner-eyebrow">
            <ShieldCheck size={16} />
            NEED URGENT HELP?
          </span>
          <h2>Book a Trusted Local Pro Today</h2>
          <p>
            Verified providers, upfront starting prices, and direct booking
            tracking — all in one place.
          </p>
        </div>

        <Link to="/services" className="button button-primary">
          Explore Services <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default HowItWorks;