import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, profile, loading, configured } = useAuth();
  const location = useLocation();
  if (!configured) return <main className="section-pad"><div className="container"><h1>Account setup required</h1><p>Configure Supabase in the project .env file and restart Vite.</p></div></main>;
  if (loading) return <main className="section-pad"><div className="container">Loading account…</div></main>;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (adminOnly && profile?.role !== "admin") return <Navigate to="/" replace />;
  return children;
}
