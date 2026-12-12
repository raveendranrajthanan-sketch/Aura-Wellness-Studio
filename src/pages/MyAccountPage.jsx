import React from "react";
import { useAuth } from "../context/AuthContext";

export default function MyAccountPage() {
  const {user,profile}=useAuth();
  return <main><section className="page-hero compact"><div className="container"><span className="eyebrow light-eyebrow">YOUR PROFILE</span><h1>My <em>account.</em></h1></div></section>
    <section className="section-pad"><div className="container auth-card account-card">
      <div className="profile-avatar large">a</div><h2>{profile?.full_name||"Aura customer"}</h2>
      <p>{user?.email}</p><p className="muted">Customer account</p>
    </div></section></main>;
}
