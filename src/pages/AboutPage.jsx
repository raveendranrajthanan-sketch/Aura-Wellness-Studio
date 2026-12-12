
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const presentationSlides = [
  {
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=90",
    title: "A Moment of Calm",
    subtitle: "Discover the art of slowing down."
  },
  {
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1400&q=90",
    title: "Thoughtful Wellness",
    subtitle: "Care designed around you."
  },
  {
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1400&q=90",
    title: "Relax. Restore. Renew.",
    subtitle: "Let every moment bring you balance."
  },
  {
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1400&q=90",
    title: "Your Time. Your Aura.",
    subtitle: "A little time for yourself."
  }
];


function AboutVine({ className = "" }) {
  return (
    <div className={`about-vine ${className}`} aria-hidden="true">
      <svg viewBox="0 0 700 180" preserveAspectRatio="none">
        <path
          className="vine-stem"
          d="M5 160 C100 130 90 45 190 65 S280 150 360 95 S480 10 540 65 S630 130 695 15"
        />

        {[90, 190, 290, 390, 490, 590].map((x, i) => (
          <g key={x} className="vine-leaf" style={{ animationDelay: `${i * 0.4}s` }}>
            <path
              d={`M${x} ${95 - (i % 2) * 25} q-35 -40 -48 -5 q20 28 48 5`}
            />
            <path
              d={`M${x} ${95 - (i % 2) * 25} q30 -38 48 -5 q-18 28 -48 5`}
            />
          </g>
        ))}

        {[145, 345, 545].map((x, i) => (
          <g
            key={x}
            className="vine-flower"
            style={{ animationDelay: `${i * 0.8}s` }}
            transform={`translate(${x} ${i === 1 ? 45 : 85})`}
          >
            <circle cx="0" cy="-10" r="7" />
            <circle cx="10" cy="0" r="7" />
            <circle cx="0" cy="10" r="7" />
            <circle cx="-10" cy="0" r="7" />
            <circle className="flower-center" r="4" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function AboutPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setActiveSlide((current) =>
        (current + 1) % presentationSlides.length
      );
    }, 4500);

    return () => clearInterval(timer);
  }, [paused]);

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % presentationSlides.length
    );
  };

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + presentationSlides.length) %
      presentationSlides.length
    );
  };

  return (
    
  <main className="about-page">
    <AboutVine className="about-vine-background" />
      {/* ABOUT HERO WITH AUTO PRESENTATION */}
      <section className="page-hero about-hero">
        <div className="container about-hero-grid">

          <div className="about-hero-content">
            <span className="eyebrow light-eyebrow">
              OUR STORY
            </span>

            <h1>
              A space to <em>come back to you.</em>
            </h1>

            <p>
              Wellbeing is not a luxury. It is a moment of care
              you deserve to make time for.
            </p>

            <Link to="/services" className="button about-hero-button">
              Explore Our Treatments <span>↗</span>
            </Link>
          </div>

          <div
            className="about-presentation"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="presentation-screen">

              {presentationSlides.map((slide, index) => (
                <div
                  className={`presentation-slide ${
                    activeSlide === index ? "active" : ""
                  }`}
                  key={slide.title}
                  aria-hidden={activeSlide !== index}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading="eager"
                  />

                  <div className="presentation-overlay">
                    <span>AURA WELLNESS STUDIO</span>
                    <h2>{slide.title}</h2>
                    <p>{slide.subtitle}</p>
                  </div>
                </div>
              ))}

              <div className="presentation-top-label">
                AURA PRESENTATION
              </div>

              <div className="presentation-controls">
                <button
                  type="button"
                  onClick={previousSlide}
                  aria-label="Previous slide"
                >
                  ‹
                </button>

                <div className="presentation-indicators">
                  {presentationSlides.map((slide, index) => (
                    <button
                      key={slide.title}
                      type="button"
                      className={activeSlide === index ? "active" : ""}
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                >
                  ›
                </button>
              </div>
            </div>

            <div className="presentation-caption">
              <span>OUR WORLD OF WELLNESS</span>
              <strong>
                {String(activeSlide + 1).padStart(2, "0")} / 04
              </strong>
            </div>
          </div>

        </div>
        
      </section>

      {/* WHY AURA */}
      <section className="section-pad">
        <div className="container about-grid">
          <div className="about-photo">
            <img
              src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1200&q=85"
              alt="A peaceful wellness treatment setting"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">WHY AURA EXISTS</span>
            <h2>Care should feel<br /><em>personal.</em></h2>

            <p>
              Aura Wellness Studio was imagined as a welcoming place where
              self-care feels uncomplicated. We bring together thoughtful
              treatments, warm hospitality and a calm environment so every
              guest can enjoy time that is truly their own.
            </p>

            <p>
              Our approach is simple: listen first, tailor the experience
              and treat every person with kindness.
            </p>

            <div className="values-row">
              <div>
                <strong>Our Mission</strong>
                <span>
                  Make everyday wellbeing more accessible and personal.
                </span>
              </div>
              <div>
                <strong>Our Vision</strong>
                <span>
                  Become a welcoming destination for thoughtful self-care.
                </span>
              </div>
              <div>
                <strong>Our Values</strong>
                <span>
                  Kindness, care, quality and respect.
                </span>
              </div>
            </div>

            <Link to="/services" className="button">
              Explore Treatments
            </Link>
          </div>
        </div>
        
      </section>

      {/* AURA PROMISE */}
      <section className="values-band">
        <div className="container values-band-grid">
          <div>
            <span className="eyebrow light-eyebrow">
              THE AURA PROMISE
            </span>
            <h2>Small moments.<br /><em>Meaningful care.</em></h2>
          </div>

          <p>
            We aim to create an experience where you feel welcomed, heard
            and comfortable. Our team will always explain your treatment,
            respect your preferences and adapt the experience to your needs.
          </p>
        </div>
        
      </section>

      {/* OUR PEOPLE */}
      <section className="section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE PEOPLE BEHIND AURA</span>
              <h2>Care in every <em>detail.</em></h2>
            </div>
          </div>

          <p>
            Our wellness specialists focus on attentive service,
            personalised treatments and making every guest feel comfortable
            throughout their visit.
          </p>
        </div> 
      </section>
    </main>
  );
}
