import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Clock,
  Star,
  Wrench,
  Users,
  CheckCircle2,
  ArrowRight,
  MapPin,
} from "lucide-react";
import "./About.css";

function About() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Verified Local Professionals",
      description:
        "Every service provider on QuickServe is reviewed and rated by real customers so you always know who is coming to your doorstep.",
    },
    {
      icon: Clock,
      title: "Fast & Reliable Scheduling",
      description:
        "Pick a date and time that fits your routine. Track your booking status live from Pending to Completed without endless follow-up calls.",
    },
    {
      icon: Star,
      title: "Transparent Pricing & Reviews",
      description:
        "Upfront starting prices with zero hidden surprises, backed by genuine post-service ratings directly from verified bookings.",
    },
  ];

  const stats = [
    { value: "1,000+", label: "Happy Customers" },
    { value: "50+", label: "Verified Providers" },
    { value: "4.8/5", label: "Average Rating" },
    { value: "24/7", label: "Booking Access" },
  ];

  return (
    <main className="about-page">
      {/* HERO SECTION */}
      <section className="about-hero">
        <span className="about-badge">
          <Wrench size={15} />
          About QuickServe
        </span>

        <h1>
          Making Local Home Services <span>Simple, Safe & Reliable.</span>
        </h1>

        <p className="about-subtitle">
          QuickServe connects households with trusted local professionals for
          plumbing, electrical, cleaning, appliance repair, and everyday home
          maintenance — all in one seamless platform.
        </p>

        <div className="about-hero-actions">
          <Link to="/services" className="button button-primary">
            Explore Services <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="about-stats">
        {stats.map((item) => (
          <div key={item.label} className="about-stat-card">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      {/* MISSION / STORY */}
      <section className="about-story">
        <div className="about-story-content">
          <span className="section-eyebrow">OUR MISSION</span>
          <h2>Built to Bridge the Gap Between Homes and Skilled Pros</h2>
          <p>
            Finding a dependable technician shouldn't require asking ten
            neighbours or worrying about unfair pricing. QuickServe was built to
            give customers an effortless booking experience while empowering
            independent local service providers to grow their business online.
          </p>

          <ul className="about-checklist">
            <li>
              <CheckCircle2 size={18} />
              <span>Role-based dashboards for Customers, Providers, and Admins</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Location-aware service discovery across local areas</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Verified reviews tied strictly to completed bookings</span>
            </li>
          </ul>
        </div>

        <div className="about-story-card">
          <div className="about-story-icon">
            <Users size={36} />
          </div>
          <h3>Community First</h3>
          <p>
            Whether it's a leaky pipe on a Sunday morning or a full home deep
            clean, QuickServe brings skilled neighbourhood professionals right
            to your door.
          </p>
          <div className="about-location-tag">
            <MapPin size={16} />
            <span>Serving Local Neighbourhoods Across Maharashtra</span>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-values">
        <div className="about-section-header">
          <span className="section-eyebrow">WHY QUICKSERVE</span>
          <h2>What Sets Us Apart</h2>
        </div>

        <div className="about-values-grid">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="about-value-card">
                <div className="about-value-icon">
                  <Icon size={24} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="about-cta">
        <h2>Ready to Get Things Done?</h2>
        <p>
          Browse verified services in your area and book a trusted professional
          in under a minute.
        </p>
        <Link to="/services" className="button button-primary">
          Book a Service Now <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default About;