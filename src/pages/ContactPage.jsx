
import React, { useState } from "react";
import { business } from "../constants/data";
import FormField from "../components/FormField";
import { validateContact } from "../utils/validators";

const initial = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

export default function ContactPage() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const whatsappNumber = business.whatsapp.replace(/\D/g, "");
  const mapLocation = encodeURIComponent(business.address);

  const change = (field, value) => {
    setValues((previous) => ({
      ...previous,
      [field]: value
    }));

    setSuccess(false);
  };

  const submit = (e) => {
    e.preventDefault();

    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (!Object.values(nextErrors).some(Boolean)) {
      setSuccess(true);
      setValues(initial);
    }
  };

  return (
    <main className="contact-page">
      <section className="page-hero compact">
        <div className="container">
          <span className="eyebrow light-eyebrow">
            WE'RE HERE FOR YOU
          </span>
          <h1>Let's <em>talk.</em></h1>
          <p>
            Questions about a treatment? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="eyebrow">GET IN TOUCH</span>
            <h2>We'd love to<br /><em>hear from you.</em></h2>

            <p>
              Reach out for help choosing a service or to ask a question
              before your visit.
            </p>

            <div className="contact-item">
              <small>CALL US</small>
              <a href={`tel:${business.phone}`}>
                {business.phone}
              </a>
            </div>

            <div className="contact-item">
              <small>EMAIL</small>
              <a href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </div>

            <div className="contact-item">
              <small>VISIT US</small>
              <span>{business.address}</span>
            </div>

            <div className="contact-item">
              <small>OPENING HOURS</small>
              {business.openingHours.map((item) => (
                <span key={item.day}>
                  {item.day}: {item.hours}
                </span>
              ))}
            </div>

            <a
              className="button button-outline"
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp ↗
            </a>
          </div>

          <form
            className="contact-form"
            onSubmit={submit}
            noValidate
          >
            <span className="eyebrow">SEND A MESSAGE</span>
            <h2>How can we <em>help?</em></h2>

            <FormField
              label="Full name"
              name="name"
              value={values.name}
              onChange={(e) => change("name", e.target.value)}
              error={errors.name}
              placeholder="Your name"
            />

            <FormField
              label="Email address"
              name="email"
              type="email"
              value={values.email}
              onChange={(e) => change("email", e.target.value)}
              error={errors.email}
              placeholder="you@example.com"
            />

            <FormField
              label="Phone number"
              name="phone"
              type="tel"
              value={values.phone}
              onChange={(e) => change("phone", e.target.value)}
              error={errors.phone}
              placeholder="0771234567"
            />

            <FormField
              label="Your message"
              name="message"
              as="textarea"
              value={values.message}
              onChange={(e) => change("message", e.target.value)}
              error={errors.message}
              placeholder="Tell us how we can help..."
            />

            <button className="button" type="submit">
              Send enquiry <span>↗</span>
            </button>

            {success && (
              <p className="success-message" role="status">
                Thank you! Your enquiry has been recorded for this
                demonstration.
              </p>
            )}

            <p className="fine-print">
              Demo form only. No email is sent and no information
              is transmitted to a server.
            </p>
          </form>
        </div>

        <div className="container">
          <div className="map-embed">
            <iframe
              title="Map showing Aura Wellness Studio location"
              src={`https://maps.google.com/maps?q=${mapLocation}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
