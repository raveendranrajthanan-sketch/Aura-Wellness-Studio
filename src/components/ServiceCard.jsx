import React from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import { useSelection } from "../context/SelectionContext";

export default function ServiceCard({ service }) {
  const { selectedIds, addService, removeService } = useSelection();
  const isSelected = selectedIds.includes(service.id);

  return (
    <article className="service-card">
      <Link to={`/services/${service.slug}`} className="service-image-wrap">
        <img
          src={service.image}
          alt={service.name}
          className="service-image"
          loading="lazy"
        />
        {service.featured && <span className="image-tag">AURA FAVOURITE</span>}
      </Link>
      <div className="service-card-body">
        <div className="eyebrow">
          {service.category} <span>·</span> {service.duration} min
        </div>
        <h3>
          <Link to={`/services/${service.slug}`}>{service.name}</Link>
        </h3>
        <p>{service.short}</p>
        <div className="service-card-bottom">
          <strong>{formatPrice(service.price)}</strong>
          <Link to={`/services/${service.slug}`} className="text-link">
            Explore <span>↗</span>
          </Link>
        </div>
        <button
          type="button"
          className={`service-add-button ${isSelected ? "is-selected" : ""}`}
          onClick={() => isSelected ? removeService(service.id) : addService(service.id)}
          aria-pressed={isSelected}
        >
          {isSelected ? "ADDED TO BOOKING ✓" : "ADD TO BOOKING →"}
        </button>
      </div>
    </article>
  );
}
