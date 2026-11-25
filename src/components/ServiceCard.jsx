import { Star, Clock } from "lucide-react";

function ServiceCard({ service, onBook }) {
  const Icon = service.icon;
  const ratingValue = Number(service.rating || 0);
  const reviewCount = Number(service.reviews || 0);

  return (
    <div className="service-card">
      <div className="service-card-icon">
        <Icon size={28} />
      </div>

      <div className="service-card-content">
        <span className="service-category">{service.category}</span>

        <h3>{service.name}</h3>

        <p>{service.description}</p>

        <div className="service-card-meta">
          <span>
            <Star
              size={15}
              fill={reviewCount > 0 ? "#f59e0b" : "none"}
              color={reviewCount > 0 ? "#f59e0b" : "currentColor"}
            />{" "}
            {reviewCount > 0
              ? `${ratingValue.toFixed(1)} (${reviewCount})`
              : "0.0 (0)"}
          </span>

          <span>
            <Clock size={15} /> {service.duration}
          </span>
        </div>

        <div className="service-card-bottom">
          <h3>₹{service.price}</h3>

          <button onClick={() => onBook(service)}>Book Now</button>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;