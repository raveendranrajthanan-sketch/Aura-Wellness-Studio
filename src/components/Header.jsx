
import React, { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { CreditCard, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useSelection } from "../context/SelectionContext";

const navItems = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const profileRef = useRef(null);
  const { user, profile, signOut } = useAuth();
  const { selectedIds } = useSelection();

  useEffect(() => {
    setOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setProfileOpen(false);
      }
    };

    const outside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target))
        setOpen(false);

      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileOpen(false);
    };

    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);

    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  return (
    <>
      <div className="top-contact-bar">
        <div className="container top-contact-inner">
          <a href="mailto:hello@gmail.com">
            <span>✉</span>
            hello@gmail.com
          </a>

          <a href="tel:0777777777">
            <span>☎</span>
            077 1234 567
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap" ref={navRef}>
          <Link
            to="/"
            className="brand"
            aria-label="Aura Wellness Studio home"
          >
            <span className="brand-mark">a</span>
            <span>
              <strong>AURA</strong>
              <small>WELLNESS STUDIO</small>
            </span>
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>

          <nav
            id="main-navigation"
            className={`main-nav ${open ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navItems.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {label}
              </NavLink>
            ))}

            <div className="header-actions">
              <Link
                to="/booking"
                className="selection-icon"
                aria-label={`Selected services: ${selectedIds.length}`}
                title="Selected services"
              >
                <CreditCard size={20} strokeWidth={1.6} />
                {selectedIds.length > 0 && (
                  <b>{selectedIds.length}</b>
                )}
              </Link>

              <div className="profile-menu-wrap" ref={profileRef}>
                <button
                  type="button"
                  className="profile-trigger"
                  aria-label="Account menu"
                  aria-expanded={profileOpen}
                  onClick={() => setProfileOpen((v) => !v)}
                >
                  <UserRound size={20} strokeWidth={1.6} />
                </button>

                {profileOpen && (
                  <div className="profile-dropdown">
                    {user ? (
                      <>
                        <div className="profile-summary">
                          <span className="profile-avatar">a</span>
                          <div>
                            <strong>
                              {profile?.full_name ||
                                user.email?.split("@")[0] ||
                                "Aura customer"}
                            </strong>
                            <small>{user.email}</small>
                          </div>
                        </div>

                        <div className="profile-divider" />

                        <Link
                          to="/my-account"
                          onClick={() => setProfileOpen(false)}
                        >
                          <UserRound size={16} />
                          <span>My Account</span>
                        </Link>

                        <Link
                          to={
                            profile?.role === "admin"
                              ? "/admin"
                              : "/my-bookings"
                          }
                          onClick={() => setProfileOpen(false)}
                        >
                          ▤{" "}
                          <span>
                            {profile?.role === "admin"
                              ? "Admin Dashboard"
                              : "My Bookings"}
                          </span>
                        </Link>

                        <button
                          type="button"
                          onClick={async () => {
                            await signOut();
                            setProfileOpen(false);
                          }}
                        >
                          ↪ <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="profile-summary">
                          <span className="profile-avatar">a</span>
                          <div>
                            <strong>Welcome to Aura</strong>
                            <small>Sign in to manage your visits</small>
                          </div>
                        </div>

                        <div className="profile-divider" />

                        <Link
                          to="/login"
                          onClick={() => setProfileOpen(false)}
                        >
                          <UserRound size={16} />
                          <span>Customer Login</span>
                        </Link>

                        <Link
                          to="/register"
                          onClick={() => setProfileOpen(false)}
                        >
                          ＋ <span>Create Account</span>
                        </Link>

                        <Link
                          to="/admin/login"
                          onClick={() => setProfileOpen(false)}
                        >
                          ▤ <span>Admin Login</span>
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
