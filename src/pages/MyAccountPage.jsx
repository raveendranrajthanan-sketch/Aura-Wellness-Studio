
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function MyAccountPage() {
  const { user, profile } = useAuth();

  const customerName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    "Aura Customer";

  return (
    <main className="my-account-page">

      {/* ACCOUNT HERO */}
      <section className="page-hero compact account-hero">
        <div className="container">
          <span className="eyebrow light-eyebrow">
            YOUR PERSONAL SPACE
          </span>
          <h1>
            Welcome <em>back.</em>
          </h1>
          <p>Your Aura journey, all in one place.</p>
        </div>
      </section>

      {/* ACCOUNT DASHBOARD */}
      <section className="section-pad account-dashboard">
        <div className="container">

          <div className="account-welcome">
            <div>
              <span className="eyebrow">MY AURA ACCOUNT</span>
              <h2>It's lovely to have you here.</h2>
              <p>Manage your profile and keep track of your wellness visits.</p>
            </div>
            <div className="account-welcome-icon">
              <span>✦</span>
            </div>
          </div>

          <div className="account-dashboard-grid">

            {/* PROFILE CARD */}
            <article className="account-profile-card">
              <div className="account-profile-top">
                <span className="account-profile-label">
                  CUSTOMER PROFILE
                </span>
                <span className="account-status">
                  <i /> ACTIVE
                </span>
              </div>

              <div className="account-profile-avatar">a</div>

              <h2>{customerName}</h2>
              <p className="account-profile-email">{user?.email}</p>

              <div className="account-profile-divider" />

              <div className="account-info-row">
                <span>Account type</span>
                <strong>Customer</strong>
              </div>

              <div className="account-info-row">
                <span>Email address</span>
                <strong>{user?.email || "Not available"}</strong>
              </div>
            </article>

            {/* QUICK ACTIONS */}
            <div className="account-quick-actions">

              <Link to="/my-bookings" className="account-action-card">
                <div className="account-action-icon">
                  <span>▦</span>
                </div>
                <div>
                  <span className="eyebrow">YOUR APPOINTMENTS</span>
                  <h3>My Bookings</h3>
                  <p>View and manage your wellness appointments.</p>
                </div>
                <span className="account-action-arrow">↗</span>
              </Link>

              <Link to="/services" className="account-action-card">
                <div className="account-action-icon">
                  <span>✧</span>
                </div>
                <div>
                  <span className="eyebrow">DISCOVER AURA</span>
                  <h3>Explore Treatments</h3>
                  <p>Find your next feel-good ritual.</p>
                </div>
                <span className="account-action-arrow">↗</span>
              </Link>

              <Link to="/booking" className="account-action-card account-booking-action">
                <div className="account-action-icon">
                  <span>＋</span>
                </div>
                <div>
                  <span className="eyebrow">MAKE TIME FOR YOU</span>
                  <h3>Book an Appointment</h3>
                  <p>Choose a treatment and reserve your visit.</p>
                </div>
                <span className="account-action-arrow">↗</span>
              </Link>

            </div>
          </div>

          <div className="account-bottom-note">
            <span>✦</span>
            <p>A little time for yourself can make all the difference.</p>
            <strong>THE AURA PROMISE</strong>
          </div>

        </div>
      </section>
    </main>
  );
}
