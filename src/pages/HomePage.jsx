
import React from "react";
import { Link } from "react-router-dom";
import { services } from "../constants/data";
import ServiceCard from "../components/ServiceCard";

export default function HomePage() {
  const featuredServices = services.filter((service) => service.featured).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-image" />

        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow light-eyebrow">YOUR MOMENT OF CALM</span>
            <h1>Make space for <em>feeling good.</em></h1>
            <p>
              Thoughtful beauty and wellness rituals, delivered with care.
              Find a treatment that feels right for you.
            </p>

            <div className="hero-actions">
              <Link to="/booking" className="button">
                Book Now <span>↗</span>
              </Link>
              <Link to="/services" className="button button-ghost">
                Explore Services
              </Link>
            </div>

            <div className="hero-note">
              <span>✦</span> A calmer kind of self-care, right here in Trincomalee.
            </div>
          </div>

          {/* 3D AURA LOGO */}
          <div className="hero-3d-logo">
            <div className="aura-logo-3d">
              <div className="electron-orbit orbit-one">
                <span className="electron electron-one" />
              </div>

              <div className="electron-orbit orbit-two">
                <span className="electron electron-two" />
              </div>
              <div className="aura-logo-inner">
                <span className="aura-logo-letter">a</span>
                <span className="aura-logo-name">AURA</span>
                <span className="aura-logo-subtitle">WELLNESS STUDIO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stamp">
          <span>TAKE A</span>
          <strong>BREATH</strong>
          <span>YOU DESERVE IT</span>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">WELCOME TO AURA</span>
            <h2>Care that starts<br /><em>with you.</em></h2>
          </div>
          <div className="intro-copy">
            <p>
              Life moves quickly. At Aura, we believe taking time for yourself
              should feel simple, personal and restorative. Our carefully
              considered treatments help you pause, recharge and leave feeling
              your best.
            </p>
            <Link to="/about" className="text-link">
              A little more about us <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE AURA EDIT</span>
              <h2>Find your <em>ritual.</em></h2>
            </div>
            <Link to="/services" className="text-link">
              View all services <span>↗</span>
            </Link>
          </div>

          <div className="service-grid">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="promise-section section-pad">
        <div className="container promise-grid">
          <div className="promise-image">
            <img
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=85"
              alt="Peaceful wellness treatment room"
              loading="lazy"
            />
          </div>

          <div className="promise-copy">
            <span className="eyebrow">THE AURA DIFFERENCE</span>
            <h2>Thoughtful details.<br /><em>Feel-good results.</em></h2>
            <p>
              Every visit is shaped around your comfort. From the first hello
              to your final moment of calm, our team is here to make your
              experience feel personal.
            </p>
            <ul className="check-list">
              <li>✓ Friendly, attentive specialists</li>
              <li>✓ Treatments tailored to your comfort</li>
              <li>✓ A calm and welcoming space</li>
            </ul>
            <Link to="/booking" className="button">Plan Your Visit</Link>
          </div>
        </div>
      </section>
      <section className="quote-section">
        <div className="container quote-inner">
          <blockquote>
            A moment to pause. A place to feel like yourself again.
          </blockquote>
          <small>THE AURA APPROACH</small>
        </div>
      </section>

      
      <section className="closing-cta">
        <div className="container closing-inner">

          {/* SOCIAL MEDIA ICONS */}
          <div className="closing-socials">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="social-3d facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.2H7.2V13H10v8h3.5z" fill="currentColor"/>
              </svg>
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="social-3d instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
              </svg>
            </a>

            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="social-3d twitter"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.5L1.8 2h6.5l4.5 6.8L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z" fill="currentColor"/>
              </svg>
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="social-3d youtube"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12c0 1.7.2 3.3.5 4.9a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.3-1.6.5-3.2.5-4.9s-.2-3.3-.5-4.9zM9.8 15.5v-7l6 3.5-6 3.5z" fill="currentColor"/>
              </svg>
            </a>
          </div>

    {/* CTA CONTENT */}
        <div className="closing-content">
          <div>
            <span className="eyebrow light-eyebrow">
              YOUR TIME STARTS HERE
            </span>

            <h2>
              Ready for a little<br />
              <em>more you?</em>
            </h2>
          </div>

          <Link to="/booking" className="button button-light">
            Book Your Appointment <span>↗</span>
          </Link>
        </div>

      </div>
    </section>

    </>
  );
}
