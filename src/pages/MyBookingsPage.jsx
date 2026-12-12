
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useAuth } from "../context/AuthContext";
import {
  services,
  staffMembers,
  timeSlots,
  business
} from "../constants/data";
import { formatPrice } from "../utils/formatPrice";

// ==========================================
// DATE HELPERS
// ==========================================

const todayString = () => {
  const d = new Date();
  const local = new Date(
    d.getTime() - d.getTimezoneOffset() * 60000
  );
  return local.toISOString().slice(0, 10);
};

const dateLabel = (date) =>
  date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-LK", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "";

const getMinutes = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

// ==========================================
// MY BOOKINGS PAGE
// ==========================================

export default function MyBookingsPage() {
  const { user } = useAuth();

  const [allBookings, setAllBookings] = useLocalStorage(
    "auraBookings",
    []
  );

  const [editing, setEditing] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [staff, setStaff] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [editError, setEditError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  // ==========================================
  // CURRENT CUSTOMER BOOKINGS
  // ==========================================

  const bookings = allBookings.filter(
    (booking) => booking.userId === user?.id
  );

  // ==========================================
  // SELECTED SERVICES
  // ==========================================

  const selectedServices = useMemo(
    () =>
      services.filter((service) =>
        selectedIds.includes(service.id)
      ),
    [selectedIds]
  );

  const totalPrice = selectedServices.reduce(
    (total, service) => total + Number(service.price),
    0
  );

  const totalDuration = selectedServices.reduce(
    (total, service) => total + Number(service.duration),
    0
  );

  // ==========================================
  // SERVICE SELECTION
  // ==========================================

  const toggleService = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

    setEditError("");
  };

  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

  const openEditor = (booking) => {
    const currentServices = Array.isArray(booking.services)
      ? booking.services
      : [];

    setSelectedIds(
      currentServices
        .map((service) => Number(service.id))
        .filter((id) =>
          services.some((service) => service.id === id)
        )
    );

    setStaff(booking.staff || "");
    setDate(booking.date || "");
    setTime(booking.time || "");

    setEditError("");
    setNotice("");
    setEditing(booking);
  };

  // ==========================================
  // CLOSE EDIT MODAL
  // ==========================================

  const closeEditor = () => {
    setEditing(null);
    setSelectedIds([]);
    setStaff("");
    setDate("");
    setTime("");
    setEditError("");
  };

  // ==========================================
  // DATE VALIDATION
  // ==========================================

  const isClosed = date
    ? business.closedDays.includes(
        new Date(`${date}T12:00:00`).getDay()
      )
    : false;

  const closingTime = date
    ? new Date(`${date}T12:00:00`).getDay() === 6
      ? 16 * 60
      : 18 * 60
    : 18 * 60;

  // ==========================================
  // BOOKING DURATION
  // ==========================================

  const getDuration = (booking) => {
    if (
      Array.isArray(booking.services) &&
      booking.services.length
    ) {
      return booking.services.reduce(
        (total, service) =>
          total + Number(service.duration || 0),
        0
      );
    }

    return Number(
      booking.totalDuration || booking.duration || 0
    );
  };

  // ==========================================
  // AVAILABLE TIME SLOTS
  // ==========================================

  const availableSlots = useMemo(() => {
    if (!date || !totalDuration || isClosed) {
      return [];
    }

    return timeSlots.filter((slot) => {
      const start = getMinutes(slot);
      const end = start + totalDuration;

      if (end > closingTime) {
        return false;
      }

      return !bookings.some((booking) => {
        if (
          booking.id === editing?.id ||
          booking.status !== "Confirmed" ||
          booking.date !== date
        ) {
          return false;
        }

        const existingStart = getMinutes(booking.time);
        const existingEnd =
          existingStart + getDuration(booking);

        return (
          start < existingEnd &&
          end > existingStart
        );
      });
    });
  }, [
    bookings,
    date,
    totalDuration,
    editing,
    closingTime,
    isClosed
  ]);

  // ==========================================
  // SAVE BOOKING CHANGES
  // ==========================================

  const saveChanges = () => {
    setEditError("");

    if (!selectedServices.length) {
      setEditError("Please select at least one service.");
      return;
    }

    if (!staff) {
      setEditError("Please select a specialist.");
      return;
    }

    if (!date || date < todayString()) {
      setEditError("Please select a valid future date.");
      return;
    }

    if (isClosed) {
      setEditError("The studio is closed on Sundays.");
      return;
    }

    if (!time || !availableSlots.includes(time)) {
      setEditError(
        "Please choose an available appointment time."
      );
      return;
    }

    const serviceData = selectedServices.map((service) => ({
      id: service.id,
      name: service.name,
      price: service.price,
      duration: service.duration,
      image: service.image,
      category: service.category
    }));

    setSaving(true);

    const updatedBookings = allBookings.map((booking) =>
      booking.id === editing.id
        ? {
            ...booking,
            services: serviceData,
            serviceId: serviceData[0].id,
            serviceName: serviceData
              .map((service) => service.name)
              .join(", "),
            price: totalPrice,
            duration: totalDuration,
            totalPrice,
            totalDuration,
            staff,
            date,
            time
          }
        : booking
    );

    setAllBookings(updatedBookings);

    setSaving(false);
    closeEditor();

    setNotice("Your booking has been updated successfully.");
  };

  // ==========================================
  // CANCEL BOOKING
  // ==========================================

  const cancel = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    setAllBookings((prev) =>
      prev.map((booking) =>
        booking.id === id
          ? {
              ...booking,
              status: "Cancelled"
            }
          : booking
      )
    );

    setNotice("Your booking has been cancelled.");
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main>
      <section className="page-hero compact">
        <div className="container">
          <span className="eyebrow light-eyebrow">
            YOUR AURA VISITS
          </span>

          <h1>
            My <em>bookings.</em>
          </h1>

          <p>Your appointments, all in one place.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">

          {notice && (
            <p
              className="booking-success-message"
              role="status"
            >
              ✓ {notice}
            </p>
          )}

          {bookings.length ? (
            <div className="booking-history">

              {bookings.map((booking) => (
                <article
                  className="history-card"
                  key={booking.id}
                >

                  <div className="history-top">
                    <span
                      className={`status-pill ${
                        booking.status === "Confirmed"
                          ? "status-confirmed"
                          : "status-cancelled"
                      }`}
                    >
                      {booking.status}
                    </span>

                    <small>{booking.id}</small>
                  </div>

                  <div className="history-services">
                    {(booking.services || []).map(
                      (service, index) => (
                        <div
                          className="history-service-item"
                          key={service.id || index}
                        >
                          <h2>{service.name}</h2>

                          <div className="history-service-meta">
                            <span>
                              {service.duration} min
                            </span>

                            <strong>
                              {formatPrice(service.price)}
                            </strong>
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  <div className="history-details">
                    <span>{dateLabel(booking.date)}</span>
                    <span>{booking.time}</span>
                    <span>
                      {booking.totalDuration} min
                    </span>
                  </div>

                  <div className="history-details">
                    <span>
                      Specialist: {booking.staff}
                    </span>
                  </div>

                  <div className="history-bottom">
                    <strong>
                      {formatPrice(booking.totalPrice)}
                    </strong>

                    {booking.status === "Confirmed" && (
                      <div className="booking-action-group">

                        <button
                          type="button"
                          className="text-button"
                          onClick={() => openEditor(booking)}
                        >
                          Edit booking
                        </button>

                        <button
                          type="button"
                          className="text-button danger"
                          onClick={() => cancel(booking.id)}
                        >
                          Cancel booking
                        </button>

                      </div>
                    )}
                  </div>

                </article>
              ))}

            </div>
          ) : (
            <div className="empty-state">
              <span>✦</span>

              <h2>No bookings yet</h2>

              <p>
                Your next little moment of calm is waiting.
              </p>

              <Link to="/services" className="button">
                Explore services
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* ======================================
          EDIT BOOKING MODAL
      ====================================== */}

      {editing && (
        <div
          className="booking-edit-overlay"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeEditor();
            }
          }}
        >

          <section
            className="booking-edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-booking-title"
          >

            <div className="booking-edit-header">
              <div>
                <span className="eyebrow">
                  MANAGE YOUR VISIT
                </span>

                <h2 id="edit-booking-title">
                  Edit your <em>booking.</em>
                </h2>

                <p>
                  Update your services and appointment details.
                </p>
              </div>

              <button
                type="button"
                className="booking-edit-close"
                onClick={closeEditor}
                aria-label="Close edit booking"
              >
                ×
              </button>
            </div>

            <div className="booking-edit-content">

              <h3>Choose your services</h3>

              <div className="booking-edit-services">

                {services.map((service) => {
                  const chosen = selectedIds.includes(service.id);

                  return (
                    <button
                      type="button"
                      key={service.id}
                      className={`booking-edit-service ${
                        chosen ? "chosen" : ""
                      }`}
                      onClick={() => toggleService(service.id)}
                      aria-pressed={chosen}
                    >

                      <img src={service.image} alt="" />

                      <span>
                        <strong>{service.name}</strong>

                        <small>
                          {service.category} · {service.duration} min
                        </small>
                      </span>

                      <b>{formatPrice(service.price)}</b>

                      <i>{chosen ? "✓" : "+"}</i>

                    </button>
                  );
                })}

              </div>

              <div className="booking-edit-total">
                <span>
                  {selectedServices.length} services ·{" "}
                  {totalDuration} minutes
                </span>

                <strong>{formatPrice(totalPrice)}</strong>
              </div>

              <div className="form-field">
                <label htmlFor="edit-specialist">
                  Preferred specialist
                </label>

                <select
                  id="edit-specialist"
                  value={staff}
                  onChange={(e) => setStaff(e.target.value)}
                >
                  <option value="">
                    Choose specialist
                  </option>

                  {staffMembers.map((person) => (
                    <option key={person} value={person}>
                      {person}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="edit-date">
                  Appointment date
                </label>

                <input
                  id="edit-date"
                  type="date"
                  min={todayString()}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime("");
                    setEditError("");
                  }}
                />

                <small className="field-hint">
                  Monday – Friday: 9 AM – 6 PM · Saturday: 9 AM – 4 PM
                </small>
              </div>

              {date && isClosed && (
                <p className="field-error">
                  The studio is closed on Sundays.
                </p>
              )}

              <div className="form-field">
                <label>Available time</label>

                <div className="time-grid">

                  {timeSlots.map((slot) => {
                    const available =
                      availableSlots.includes(slot);

                    return (
                      <button
                        type="button"
                        key={slot}
                        disabled={!available}
                        className={`time-slot ${
                          time === slot ? "selected" : ""
                        }`}
                        onClick={() => {
                          setTime(slot);
                          setEditError("");
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}

                </div>
              </div>

              {editError && (
                <p className="field-error" role="alert">
                  {editError}
                </p>
              )}

              <div className="booking-edit-actions">

                <button
                  type="button"
                  className="button button-outline"
                  onClick={closeEditor}
                  disabled={saving}
                >
                  Close
                </button>

                <button
                  type="button"
                  className="button"
                  onClick={saveChanges}
                  disabled={saving}
                >
                  {saving ? "Updating..." : "Update Booking"}
                </button>

              </div>

            </div>
          </section>
        </div>
      )}

    </main>
  );
}
