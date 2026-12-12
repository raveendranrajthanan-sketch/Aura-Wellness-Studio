
import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";

const BOOKINGS_KEY = "auraBookings";
const USERS_KEY = "auraUsers";

const readStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const formatPrice = (price) =>
  `LKR ${Number(price || 0).toLocaleString("en-LK")}`;

const formatDate = (date) => {
  if (!date) return "Date not available";

  const parsed = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

export default function AdminDashboardPage() {
  const { signOut } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = () => {
    setBookings(readStorage(BOOKINGS_KEY));

    const users = readStorage(USERS_KEY);
    setCustomers(users.filter((user) => user.role !== "admin"));

    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();

    window.addEventListener("storage", loadDashboard);

    return () => {
      window.removeEventListener("storage", loadDashboard);
    };
  }, []);

  const stats = useMemo(() => {
    const confirmed = bookings.filter(
      (booking) => booking.status === "Confirmed"
    );

    const pending = bookings.filter(
      (booking) => booking.status === "Pending"
    );

    const revenue = confirmed.reduce(
      (total, booking) =>
        total + Number(
          booking.totalPrice ?? booking.price ?? 0
        ),
      0
    );

    return {
      total: bookings.length,
      pending: pending.length,
      confirmed: confirmed.length,
      customers: customers.length,
      revenue
    };
  }, [bookings, customers]);

  const monthlyData = useMemo(() => {
    const today = new Date();

    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - (5 - index),
        1
      );

      const month = date.getMonth();
      const year = date.getFullYear();

      const count = bookings.filter((booking) => {
        const bookingDate = new Date(
          `${booking.date || ""}T00:00:00`
        );

        return (
          !Number.isNaN(bookingDate.getTime()) &&
          bookingDate.getMonth() === month &&
          bookingDate.getFullYear() === year
        );
      }).length;

      return {
        label: date.toLocaleDateString("en", {
          month: "short"
        }),
        count
      };
    });
  }, [bookings]);

  const maxMonthlyBookings = Math.max(
    ...monthlyData.map((item) => item.count),
    1
  );

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.date || 0) -
        new Date(a.createdAt || a.date || 0)
    )
    .slice(0, 5);

  const updateStatus = (id, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status: newStatus }
        : booking
    );

    localStorage.setItem(
      BOOKINGS_KEY,
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);
  };

  if (loading) {
    return (
      <main className="section-pad">
        <div className="container">
          <p>Loading dashboard...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-dashboard-page">

      {/* Dashboard Hero */}
      <section className="page-hero compact">
        <div className="container">
          <span className="eyebrow light-eyebrow">
            AURA MANAGEMENT
          </span>

          <h1>
            Admin <em>dashboard.</em>
          </h1>

          <p>Manage your wellness studio in one place.</p>

          <button
            className="button button-small"
            onClick={signOut}
          >
            Sign out
          </button>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">

          {/* Welcome */}
          <div className="admin-section-heading">
            <div>
              <span className="eyebrow">OVERVIEW</span>
              <h2>Studio at a glance.</h2>
              <p>Here's what's happening at Aura Wellness Studio.</p>
            </div>
          </div>

          {/* Statistics */}
          <div className="admin-stats-grid">

            <article className="admin-stat-card">
              <span className="admin-stat-icon">▦</span>
              <p>Total Bookings</p>
              <h3>{stats.total}</h3>
              <span>All appointments</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-icon">◷</span>
              <p>Pending Bookings</p>
              <h3>{stats.pending}</h3>
              <span>Awaiting confirmation</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-icon">✓</span>
              <p>Confirmed Bookings</p>
              <h3>{stats.confirmed}</h3>
              <span>Confirmed appointments</span>
            </article>

            <article className="admin-stat-card">
              <span className="admin-stat-icon">♙</span>
              <p>Total Customers</p>
              <h3>{stats.customers}</h3>
              <span>Registered customers</span>
            </article>

            <article className="admin-stat-card admin-revenue-card">
              <span className="admin-stat-icon">LKR</span>
              <p>Confirmed Booking Value</p>
              <h3>{formatPrice(stats.revenue)}</h3>
              <span>From confirmed bookings</span>
            </article>

          </div>

          {/* Monthly Overview */}
          <div className="admin-analytics-grid">

            <section className="admin-panel">
              <div className="admin-panel-heading">
                <div>
                  <span className="eyebrow">PERFORMANCE</span>
                  <h2>Monthly bookings.</h2>
                </div>
                <span className="admin-panel-note">
                  Last 6 months
                </span>
              </div>

              <div className="admin-chart">
                {monthlyData.map((item) => (
                  <div className="admin-chart-column" key={item.label}>
                    <strong>{item.count}</strong>

                    <div className="admin-chart-track">
                      <div
                        className="admin-chart-bar"
                        style={{
                          height: `${
                            (item.count / maxMonthlyBookings) * 100
                          }%`
                        }}
                      />
                    </div>

                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Booking Summary */}
            <section className="admin-panel admin-summary-panel">
              <span className="eyebrow">BOOKING SUMMARY</span>
              <h2>Appointment status.</h2>

              <div className="admin-summary-row">
                <span>Confirmed</span>
                <strong>{stats.confirmed}</strong>
              </div>

              <div className="admin-summary-row">
                <span>Pending</span>
                <strong>{stats.pending}</strong>
              </div>

              <div className="admin-summary-row">
                <span>Cancelled</span>
                <strong>
                  {bookings.filter(
                    (b) => b.status === "Cancelled"
                  ).length}
                </strong>
              </div>

              <div className="admin-summary-row">
                <span>Total</span>
                <strong>{stats.total}</strong>
              </div>
            </section>

          </div>

          {/* Recent Bookings */}
          <section className="admin-panel admin-recent-panel">
            <div className="admin-panel-heading">
              <div>
                <span className="eyebrow">LATEST ACTIVITY</span>
                <h2>Recent bookings.</h2>
              </div>

              <span className="admin-panel-note">
                Latest 5 appointments
              </span>
            </div>

            {recentBookings.length === 0 ? (
              <p className="admin-empty">
                No bookings yet. Customer appointments will appear here.
              </p>
            ) : (
              <div className="admin-booking-list">
                {recentBookings.map((booking) => (
                  <article
                    className="admin-booking-row"
                    key={booking.id}
                  >
                    <div className="admin-booking-info">
                      <strong>
                        {booking.customer?.name || "Customer"}
                      </strong>

                      <span>
                        {booking.services?.map((service) => service.name).join(", ") ||
                          booking.serviceName ||
                          "Service"}
                      </span>

                      <small>
                        {formatDate(booking.date)} · {booking.time}
                      </small>
                    </div>

                    <div className="admin-booking-meta">
                      <strong>
                        {formatPrice(
                          booking.totalPrice ?? booking.price
                        )}
                      </strong>

                      <span
                        className={`status-pill ${
                          booking.status === "Confirmed"
                            ? "confirmed"
                            : booking.status === "Cancelled"
                            ? "cancelled"
                            : "pending"
                        }`}
                      >
                        {booking.status || "Pending"}
                      </span>
                    </div>

                    <div className="admin-booking-actions">
                      {booking.status !== "Confirmed" &&
                        booking.status !== "Cancelled" && (
                          <button
                            className="button button-small"
                            onClick={() =>
                              updateStatus(booking.id, "Confirmed")
                            }
                          >
                            Confirm
                          </button>
                        )}

                      {booking.status !== "Cancelled" && (
                        <button
                          className="button button-small button-outline"
                          onClick={() =>
                            updateStatus(booking.id, "Cancelled")
                          }
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

        </div>
      </section>
    </main>
  );
}
