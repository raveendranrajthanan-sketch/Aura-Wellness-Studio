
import React from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import { useSelection } from "../context/SelectionContext";

export default function ServiceCard({ service }) {
  const { selectedIds, addService, removeService } = useSelection();
  const isSelected = selectedIds.includes(service.id);

  return (
    <article className="service-card premium-service-card">

      <Link
        to={`/services/${service.slug}`}
        className="service-image-wrap premium-service-image"
      >
        <img
          src={service.image}
          alt={service.name}
          className="service-image"
          loading="lazy"
        />

        <span className="service-image-shade"></span>

        {service.featured && (
          <span className="image-tag">
            ✦ AURA FAVOURITE
          </span>
        )}

        <span className="service-image-explore">
          Discover Treatment ↗
        </span>
      </Link>

      <div className="service-card-body premium-service-body">

        <div className="premium-service-meta">
          <span>{service.category}</span>
          <span className="meta-divider">✦</span>
          <span>{service.duration} min</span>
        </div>

        <h3>
          <Link to={`/services/${service.slug}`}>
            {service.name}
          </Link>
        </h3>

        <p className="premium-service-description">
          {service.short}
        </p>

        <div className="premium-service-divider"></div>

        <div className="service-card-bottom premium-service-bottom">
          <div className="premium-price">
            <span>YOUR EXPERIENCE</span>
            <strong>{formatPrice(service.price)}</strong>
          </div>

          <Link
            to={`/services/${service.slug}`}
            className="text-link premium-explore-link"
          >
            Explore <span>↗</span>
          </Link>
        </div>

        <button
          type="button"
          className={`service-add-button premium-add-button ${
            isSelected ? "is-selected" : ""
          }`}
          onClick={() =>
            isSelected
              ? removeService(service.id)
              : addService(service.id)
          }
          aria-pressed={isSelected}
        >
          {isSelected
            ? "✓ ADDED TO BOOKING"
            : "ADD TO BOOKING  →"}
        </button>

      </div>
    </article>
  );
}
