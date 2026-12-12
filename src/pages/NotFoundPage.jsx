import React from "react";
import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return <main className="not-found"><div><span className="eyebrow">A LITTLE DETOUR</span><strong className="error-code">404</strong><h1>This page has wandered <em>off to relax.</em></h1><p>The page you're looking for doesn't seem to be here.</p><div className="button-row center"><Link to="/" className="button">Back home</Link><Link to="/services" className="button button-outline">View services</Link></div></div></main>;
}
