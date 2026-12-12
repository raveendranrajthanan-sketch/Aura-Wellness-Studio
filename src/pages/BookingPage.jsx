
import React, { useMemo, useRef, useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSelection } from "../context/SelectionContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

import {
  services,
  staffMembers,
  timeSlots,
  business
} from "../constants/data";

import { formatPrice } from "../utils/formatPrice";
import { validateCustomer, validators } from "../utils/validators";

import StepIndicator from "../components/StepIndicator";
import FormField from "../components/FormField";

// ==========================================
// INITIAL VALUES
// ==========================================

const emptyCustomer = {
  name: "",
  email: "",
  phone: "",
  notes: ""
};

const todayString = () => {
  const d = new Date();
  const local = new Date(
    d.getTime() - d.getTimezoneOffset() * 60000
  );

  return local.toISOString().slice(0, 10);
};

const dateLabel = (value) =>
  value
    ? new Date(`${value}T12:00:00`).toLocaleDateString(
        "en-LK",
        {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric"
        }
      )
    : "";

// ==========================================
// BOOKING PAGE
// ==========================================

export default function BookingPage() {

  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();  
  const { selectedIds, clearSelection } = useSelection();
  const [bookings, setBookings] = useLocalStorage("auraBookings", []);

  const initial = services.find(
    (s) => s.slug === params.get("service")
  );

  // Booking states
  const [step, setStep] = useState(1);
  const [serviceIds, setServiceIds] = useState(
  initial ? [initial.id] : selectedIds);
  const [staff, setStaff] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Customer states
  const [customer, setCustomer] = useState(emptyCustomer);

  // Validation states
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const [terms, setTerms] = useState(false);
  const [message, setMessage] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  // ==========================================
  // REFERENCES FOR ACCESSIBILITY FOCUS
  // ==========================================

  const serviceRef = useRef(null);
  const staffRef = useRef(null);
  const dateRef = useRef(null);
  const timeRef = useRef(null);
  const termsRef = useRef(null);

  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    phone: useRef(null),
    notes: useRef(null)
  };

  // ==========================================
// SELECTED SERVICES - MULTIPLE SELECTION
// ==========================================

const selectedServices = services.filter((s) =>
  serviceIds.includes(s.id)
);

const totalPrice = selectedServices.reduce(
  (total, service) => total + service.price,
  0
);

const totalDuration = selectedServices.reduce(
  (total, service) => total + service.duration,
  0
);

const isClosed = date
  ? business.closedDays.includes(
      new Date(`${date}T12:00:00`).getDay()
    )
  : false;


// ==========================================
// TOGGLE SERVICE SELECTION
// ==========================================

const toggleService = (id) => {
  setServiceIds((prev) =>
    prev.includes(id)
      ? prev.filter((serviceId) => serviceId !== id)
      : [...prev, id]
  );

  setErrors((prev) => ({
    ...prev,
    service: ""
  }));

  setMessage("");
};

  // ==========================================
// LOCALSTORAGE BOOKED TIME SLOTS
// ==========================================

const toMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const availabilityBookings = bookings.filter(
  (booking) =>
    booking.date === date &&
    booking.status === "Confirmed"
);

const bookedSlots = useMemo(() => {
  if (!date || !totalDuration) return [];

  const day = new Date(`${date}T12:00:00`).getDay();
  const closingTime = day === 6 ? 16 * 60 : 18 * 60;

  return timeSlots.filter((slot) => {
    const start = toMinutes(slot);
    const end = start + totalDuration;

    if (end > closingTime) return true;

    return availabilityBookings.some((booking) => {
      if (!booking.time) return false;

      const bookingStart = toMinutes(booking.time);
      const bookingEnd =
        bookingStart + Number(booking.totalDuration || 0);

      return start < bookingEnd && end > bookingStart;
    });
  });
}, [availabilityBookings, date, totalDuration]);

  // ==========================================
  // AUTOMATIC FOCUS
  // ==========================================

  const focusFirstInvalid = (fieldErrors) => {

    const firstInvalid = Object.keys(fieldErrors).find(
      (key) => fieldErrors[key]
    );

    if (!firstInvalid) return;

    let target = null;

    if (firstInvalid === "service") {
      target = serviceRef.current;
    } else if (firstInvalid === "staff") {
      target = staffRef.current;
    } else if (firstInvalid === "date") {
      target = dateRef.current;
    } else if (firstInvalid === "time") {
      target = timeRef.current;
    } else if (firstInvalid === "terms") {
      target = termsRef.current;
    } else {
      target = fieldRefs[firstInvalid]?.current;
    }

    if (target) {
      window.requestAnimationFrame(() => {
        target.focus();
      });
    }
  };

  // ==========================================
  // CUSTOMER VALIDATION
  // ==========================================

  const fieldValidators = {
    name: validators.name,
    email: validators.email,
    phone: validators.phone,
    notes: validators.notes
  };

  const updateCustomer = (field, value) => {

    setCustomer((prev) => ({
      ...prev,
      [field]: value
    }));

    // Live validation after interaction
    if (touched[field] || errors[field]) {

      const error = fieldValidators[field](value);

      setErrors((prev) => ({
        ...prev,
        [field]: error
      }));
    }
  };

  // ==========================================
  // BLUR VALIDATION
  // ==========================================

  const handleFieldBlur = (field) => {

    setTouched((prev) => ({
      ...prev,
      [field]: true
    }));

    const error = fieldValidators[field](
      customer[field]
    );

    setErrors((prev) => ({
      ...prev,
      [field]: error
    }));
  };

  // ==========================================
  // VALIDATE BOOKING STEP
  // ==========================================

    const validateStep = () => {
      let next = {};

      // STEP 1: SERVICES AND SPECIALIST
      if (step === 1) {
        if (selectedServices.length === 0) {
          next.service = "Please choose at least one service.";
        }

        if (!staff) {
          next.staff = "Please choose a preferred specialist.";
        }
      }

      // STEP 2: DATE AND TIME
      if (step === 2) {
        if (!date) {
          next.date = "Choose an appointment date.";
        } else if (date < todayString()) {
          next.date = "Choose a future date.";
        } else if (isClosed) {
          next.date = "The studio is closed on Sundays.";
        }

        if (!time) {
          next.time = "Choose an available time.";
        } else if (bookedSlots.includes(time)) {
          next.time = "That time is unavailable. Choose another slot.";
        }
      }

      // STEP 3: CUSTOMER DETAILS
      if (step === 3) {
        next = validateCustomer(customer);

        setTouched({
          name: true,
          email: true,
          phone: true,
          notes: true
        });
      }

      // STEP 4: TERMS
      if (step === 4 && !terms) {
        next.terms = "Please agree to the Terms and Conditions.";
      }

      setErrors(next);

      if (Object.values(next).some(Boolean)) {
        setMessage(
          "Please complete the highlighted information before continuing."
        );

        focusFirstInvalid(next);
        return false;
      }

      setMessage("");
      return true;
    };


  // ==========================================
  // STEP NAVIGATION
  // ==========================================

  const continueStep = () => {
    if (!validateStep()) return;
    if (step === 1 && !user) {
      navigate("/login", { state: { from: { pathname: "/booking" } } });
      return;
    }
    setStep((s) => Math.min(4, s + 1));
    setErrors({});
    setMessage("");
  };

  const backStep = () => {

    setMessage("");
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  // ==========================================
  // CONFIRM BOOKING
  // ==========================================

  const confirmBooking = () => {
    if (!validateStep()) return;

    if (!user) {
      navigate("/login", {
        state: { from: { pathname: "/booking" } }
      });
      return;
    }

    const booking = {
      id: `AURA-${Date.now().toString().slice(-7)}`,
      userId: user.id,

      // Multiple services
      services: selectedServices.map((service) => ({
        id: service.id,
        name: service.name,
        price: service.price,
        duration: service.duration,
        image: service.image,
        category: service.category
      })),

      // Backward compatibility
      serviceId: selectedServices[0].id,
      serviceName: selectedServices.map((service) => service.name).join(", "),

      price: totalPrice,
      duration: totalDuration,
      totalPrice,
      totalDuration,

      staff,
      date,
      time,

      customer: { ...customer },

      status: "Confirmed",
      createdAt: new Date().toISOString()
    };

    // Save exactly once to LocalStorage
    setBookings((previousBookings) => [booking, ...previousBookings]);

    clearSelection();
    setConfirmed(booking);
  };

  // ==========================================
  // BOOKING CONFIRMATION SCREEN
  // ==========================================

  if (confirmed) {

    return (
      <main className="section-pad">

        <div className="container confirmation-card">

          <div className="success-icon">✓</div>

          <span className="eyebrow">
            YOUR MOMENT IS RESERVED
          </span>

          <h1>
            You're all <em>booked in.</em>
          </h1>

          <p>
            Thank you, {confirmed.customer.name}.
            We look forward to welcoming you to Aura.
          </p>

          <div className="confirmation-number">
            <small>BOOKING REFERENCE</small>
            <strong>{confirmed.id}</strong>
          </div>

          <div className="summary-box">

            <div>
              <span>Services</span>

              <strong>
                {confirmed.services
                  .map((service) => service.name)
                  .join(", ")}
              </strong>
            </div>

            <div>
              <span>Date</span>
              <strong>{dateLabel(confirmed.date)}</strong>
            </div>

            <div>
              <span>Time</span>
              <strong>{confirmed.time}</strong>
            </div>

            <div>
              <span>Specialist</span>
              <strong>{confirmed.staff}</strong>
            </div>

            <div>
              <span>Total duration</span>
              <strong>{confirmed.totalDuration} minutes</strong>
            </div>

            <div>
              <span>Total</span>
              <strong>
                {formatPrice(confirmed.totalPrice)}
              </strong>
            </div>

          </div>

          <div className="button-row center">

            <Link
              to="/my-bookings"
              className="button"
            >
              View my bookings
            </Link>

            <button
              className="button button-outline"
              onClick={() => {

                setConfirmed(null);
                setStep(1);
                setServiceIds([]);
                setStaff("");
                setDate("");
                setTime("");
                setCustomer(emptyCustomer);
                setTerms(false);
                setErrors({});
                setTouched({});
                setMessage("");

              }}
            >
              Add another booking
            </button>

          </div>

          <p className="fine-print">
            This is a frontend demonstration.
            No message or email has been sent.
          </p>

        </div>

      </main>
    );
  }

  // ==========================================
  // MAIN BOOKING INTERFACE
  // ==========================================

  return (

    <main className="section-pad booking-page">

      <div className="container booking-container">

        <div className="booking-heading">

          <span className="eyebrow">
            A LITTLE TIME FOR YOURSELF
          </span>

          <h1>
            Book your <em>visit.</em>
          </h1>

          <p>
            Four simple steps and your time at Aura is reserved.
          </p>

        </div>

        <StepIndicator current={step} />

        <div className="booking-layout">

          <section className="booking-panel">

            {/* =================================
                STEP 1: SELECT SERVICE
            ================================= */}

            {step === 1 && (

              <>
                <span className="eyebrow">STEP 01</span>

                <h2>Choose your treatment</h2>

                <p className="muted">
                  Select the service that feels right for you.
                </p>

                <div className="booking-service-list">

                    {services.map((s, index) => {

                      const isSelected = serviceIds.includes(s.id);

                      return (
                        <button
                          type="button"
                          key={s.id}
                          ref={index === 0 ? serviceRef : null}
                          className={`booking-service-option ${
                            isSelected ? "chosen" : ""
                          }`}
                          aria-pressed={isSelected}
                          onClick={() => toggleService(s.id)}
                        >

                          <img src={s.image} alt="" />

                          <span>
                            <strong>{s.name}</strong>

                            <small>
                              {s.duration} minutes · {s.category}
                            </small>
                          </span>

                          <b>{formatPrice(s.price)}</b>

                          <i>{isSelected ? "✓" : "+"}</i>

                        </button>
                      );
                    })}

                  </div>

                  <div className="selected-service-info">
                    <p>
                      {selectedServices.length} service(s) selected
                    </p>

                    <strong>
                      Total: {formatPrice(totalPrice)}
                    </strong>

                    <span>
                      Total duration: {totalDuration} minutes
                    </span>
                  </div>

                <div className="form-field">

                <label htmlFor="staff">
                  Preferred specialist *
                </label>

                <select
                  ref={staffRef}
                  id="staff"
                  value={staff}
                  required
                  aria-invalid={Boolean(errors.staff)}
                  aria-describedby={errors.staff ? "staff-error" : undefined}
                  onChange={(e) => {
                    setStaff(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      staff: ""
                    }));
                  }}
                >
                  <option value="">Choose a specialist</option>

                  {staffMembers.map((person) => (
                    <option key={person} value={person}>
                      {person}
                    </option>
                  ))}
                </select>

                {errors.staff && (
                  <small
                    id="staff-error"
                    className="field-error"
                    role="alert"
                  >
                    {errors.staff}
                  </small>
                )}

              </div>

                {errors.service && (
                  <small className="field-error" role="alert">
                    {errors.service}
                  </small>
                )}

              </>
            )}

            {/* =================================
                STEP 2: DATE AND TIME
            ================================= */}

            {step === 2 && (

              <>
                <span className="eyebrow">STEP 02</span>

                <h2>Choose date & time</h2>

                <p className="muted">
                  Appointments are available Monday to Saturday.
                </p>

                <div className="form-field">

                  <label htmlFor="booking-date">
                    Appointment date *
                  </label>

                  <input
                    ref={dateRef}
                    id="booking-date"
                    type="date"
                    min={todayString()}
                    value={date}
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={errors.date ? "booking-date-error" : undefined}
                    onBlur={() => {

                      if (date && date < todayString()) {
                        setErrors((prev) => ({
                          ...prev,
                          date: "Choose a future date."
                        }));
                      }

                    }}
                    onChange={(e) => {

                      setDate(e.target.value);
                      setTime("");

                      const newDate = e.target.value;

                      let error = "";

                      if (!newDate) {
                        error = "Choose an appointment date.";
                      } else if (newDate < todayString()) {
                        error = "Choose a future date.";
                      } else if (
                        business.closedDays.includes(
                          new Date(`${newDate}T12:00:00`).getDay()
                        )
                      ) {
                        error = "The studio is closed on Sundays.";
                      }

                      setErrors((prev) => ({
                        ...prev,
                        date: error,
                        time: ""
                      }));

                    }}
                  />

                  <small className="field-hint">
                    Studio hours: Mon–Fri 9 AM–6 PM · Sat 9 AM–4 PM
                  </small>

                  {errors.date && (
                    <small
                      id="booking-date-error"
                      className="field-error"
                      role="alert"
                    >
                      {errors.date}
                    </small>
                  )}

                </div>
                  <div className="form-field">

                    <label>Available time *</label>

                    <div className="time-grid">

                    {timeSlots
                      .filter(
                        (slot) =>
                          slot !== "17:00" ||
                          (date &&
                            new Date(`${date}T12:00:00`).getDay() !== 6)
                      )
                      .map((slot, index) => {

                        const unavailable = bookedSlots.includes(slot);

                        return (

                          <button
                            type="button"
                            key={slot}
                            ref={index === 0 ? timeRef : null}
                            disabled={
                              !date ||
                              isClosed ||
                              unavailable
                            }
                            aria-pressed={time === slot}
                            className={`time-slot ${
                              time === slot ? "selected" : ""
                            }`}
                            onClick={() => {

                              setTime(slot);

                              setErrors((prev) => ({
                                ...prev,
                                time: ""
                              }));

                            }}
                          >
                            {slot}
                            {unavailable ? " · unavailable" : ""}
                          </button>

                        );

                      })}

                  </div>

                  {errors.time && (
                    <small className="field-error" role="alert">
                      {errors.time}
                    </small>
                  )}

                </div>

                {isClosed && (
                  <div className="notice">
                    The studio is closed on Sundays.
                    Please choose another date.
                  </div>
                )}

              </>
            )}

            {/* =================================
                STEP 3: CUSTOMER DETAILS
            ================================= */}

            {step === 3 && (

              <>
                <span className="eyebrow">STEP 03</span>

                <h2>Tell us about you</h2>

                <p className="muted">
                  We need a few details for your booking.
                </p>

                <div className="form-grid">

                  <FormField
                    ref={fieldRefs.name}
                    label="Full name"
                    name="name"
                    value={customer.name}
                    onChange={(e) =>
                      updateCustomer("name", e.target.value)
                    }
                    onBlur={() => handleFieldBlur("name")}
                    error={errors.name}
                    placeholder="Your full name"
                    autoComplete="name"
                    maxLength={50}
                  />

                  <FormField
                    ref={fieldRefs.email}
                    label="Email address"
                    name="email"
                    type="email"
                    value={customer.email}
                    onChange={(e) =>
                      updateCustomer("email", e.target.value)
                    }
                    onBlur={() => handleFieldBlur("email")}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                  />

                  <FormField
                    ref={fieldRefs.phone}
                    label="Phone number"
                    name="phone"
                    type="tel"
                    value={customer.phone}
                    onChange={(e) =>
                      updateCustomer("phone", e.target.value)
                    }
                    onBlur={() => handleFieldBlur("phone")}
                    error={errors.phone}
                    placeholder="0771234567"
                    autoComplete="tel"
                    maxLength={12}
                  />

                  <FormField
                    ref={fieldRefs.notes}
                    label="Notes (optional)"
                    name="notes"
                    as="textarea"
                    required={false}
                    value={customer.notes}
                    onChange={(e) =>
                      updateCustomer("notes", e.target.value)
                    }
                    onBlur={() => handleFieldBlur("notes")}
                    error={errors.notes}
                    placeholder="Anything you'd like us to know?"
                    maxLength={500}
                  />

                </div>

              </>
            )}

            {/* =================================
                STEP 4: REVIEW BOOKING
            ================================= */}

            {step === 4 && (

              <>
                <span className="eyebrow">STEP 04</span>

                <h2>Review your booking</h2>

                <p className="muted">
                  Check everything before confirming.
                </p>

                <div className="review-card">

                  <div className="review-service-list">

                  {selectedServices.map((service) => (
                    <div className="review-service" key={service.id}>

                      <img src={service.image} alt="" />

                      <div>
                        <strong>{service.name}</strong>
                        <span>{service.duration} minutes</span>
                        <span>{formatPrice(service.price)}</span>
                      </div>

                    </div>
                  ))}

                </div>

                  <div className="summary-box">

                    <div>
                      <span>Date</span>
                      <strong>{dateLabel(date)}</strong>
                    </div>

                    <div>
                      <span>Time</span>
                      <strong>{time}</strong>
                    </div>

                    <div>
                      <span>Specialist</span>
                      <strong>{staff}</strong>
                    </div>

                    <div>
                      <span>Name</span>
                      <strong>{customer.name}</strong>
                    </div>

                    <div>
                      <span>Email</span>
                      <strong>{customer.email}</strong>
                    </div>

                    <div>
                      <span>Phone</span>
                      <strong>{customer.phone}</strong>
                    </div>

                    <div>
                      <span>Service price</span>
                      <strong>{formatPrice(totalPrice)}</strong>
                    </div>

                    <div>
                      <span>Total duration</span>
                      <strong>{totalDuration} minutes</strong>
                    </div>
                  </div>

                  <div className="review-edit">

                    <button onClick={() => setStep(1)}>
                      Edit service
                    </button>

                    <button onClick={() => setStep(2)}>
                      Edit date & time
                    </button>

                    <button onClick={() => setStep(3)}>
                      Edit details
                    </button>

                  </div>

                </div>

                <label className="checkbox-line">

                  <input
                    ref={termsRef}
                    type="checkbox"
                    checked={terms}
                    aria-invalid={Boolean(errors.terms)}
                    aria-describedby={errors.terms ? "terms-error" : undefined}
                    onChange={(e) => {

                      setTerms(e.target.checked);

                      setErrors((prev) => ({
                        ...prev,
                        terms: e.target.checked
                          ? ""
                          : prev.terms
                      }));

                    }}
                  />

                  <span>
                    I agree to the{" "}
                    <Link to="/terms" target="_blank">
                      Terms and Conditions
                    </Link>{" "}
                    and have read the{" "}
                    <Link to="/privacy" target="_blank">
                      Privacy Policy
                    </Link>.
                  </span>

                </label>

                {errors.terms && (
                  <small
                    id="terms-error"
                    className="field-error"
                    role="alert"
                  >
                    {errors.terms}
                  </small>
                )}

              </>
            )}

            {/* =================================
                GENERAL ERROR MESSAGE
            ================================= */}

            {message && (
              <div
                className="notice error-notice"
                role="alert"
                aria-live="assertive"
              >
                {message}
              </div>
            )}

            {/* =================================
                BOOKING NAVIGATION BUTTONS
            ================================= */}

            <div className="booking-actions">

              {step > 1 ? (

                <button
                  type="button"
                  className="button button-outline"
                  onClick={backStep}
                >
                  ← Back
                </button>

              ) : (

                <Link
                  to="/services"
                  className="text-link"
                >
                  ← Browse services
                </Link>

              )}

              {step < 4 ? (

                <button
                  type="button"
                  className="button"
                  onClick={continueStep}
                >
                  Continue <span>→</span>
                </button>

              ) : (

                <button
                  type="button"
                  className="button"
                  onClick={confirmBooking}
                >
                  Confirm booking <span>✓</span>
                </button>

              )}

            </div>

          </section>

          {/* =================================
              BOOKING SUMMARY SIDEBAR
          ================================= */}

          <aside className="booking-aside">

            <span className="eyebrow">
              YOUR VISIT
            </span>

            <h3>Booking summary</h3>

            {selectedServices.length > 0 ? (

              <>
                {selectedServices.map((service) => (

                  <div className="aside-service-item" key={service.id}>

                    <img
                      className="aside-service-image"
                      src={service.image}
                      alt={service.name}
                    />

                    <strong>{service.name}</strong>

                    <p>
                      {service.duration} minutes · {service.category}
                    </p>

                    <b>{formatPrice(service.price)}</b>

                  </div>

                ))}

                <div className="aside-total">
                  <span>Service total</span>
                  <strong>{formatPrice(totalPrice)}</strong>
                </div>

                <p>Total duration: {totalDuration} minutes</p>
              </>

            ) : (
              <p className="muted">
                Your selected treatments will appear here.
              </p>
            )}

            <div className="aside-note">
              ✦

              <span>
                Need help choosing?{" "}
                <Link to="/contact">Get in touch</Link>{" "}
                and we'll be happy to help.
              </span>

            </div>

          </aside>

        </div>

      </div>

    </main>
  );
}
