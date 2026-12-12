
import React from "react";
import { Link } from "react-router-dom";
import { business } from "../constants/data";

export default function Footer() {
  const whatsappNumber = business.whatsapp?.replace(/\D/g, "");

  const socialLinks = business.socialLinks || [];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">

        <div className="footer-brand">
          <Link to="/" className="brand brand-light">
            <span className="brand-mark">a</span>
            <span>
              <strong>AURA</strong>
              <small>WELLNESS STUDIO</small>
            </span>
          </Link>

          <p>{business.description}</p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/about">Our Story</Link>
          <Link to="/services">All Services</Link>
          <Link to="/booking">Book a Visit</Link>
          <Link to="/my-bookings">My Bookings</Link>
        </div>

        <div className="footer-column">
          <h3>Information</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>

          {whatsappNumber && (
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          )}

          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.name}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h3>Visit Us</h3>
          <p>{business.address}</p>

          <a href={`tel:${business.phone}`}>
            {business.phone}
          </a>

          <a href={`mailto:${business.email}`}>
            {business.email}
          </a>

          <h3 className="footer-hours-title">Opening Hours</h3>

          {business.openingHours.map((item) => (
            <p key={item.day}>
              <strong>{item.day}:</strong> {item.hours}
            </p>
          ))}
        </div>

      </div>

      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} Aura Wellness Studio.
          Training project demonstration.
        </div>
      </div>
    </footer>
  );
}
