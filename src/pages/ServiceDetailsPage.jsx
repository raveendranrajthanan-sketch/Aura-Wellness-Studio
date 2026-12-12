import React from "react";
import { Link, useParams } from "react-router-dom";
import { services } from "../constants/data";
import { formatPrice } from "../utils/formatPrice";
import ServiceCard from "../components/ServiceCard";

export default function ServiceDetailsPage() {
  const { slug } = useParams();
  const service = services.find(item => item.slug === slug);
  if (!service) return <main className="container section-pad"><div className="empty-state"><h1>Service not found</h1><p>We couldn't find that treatment.</p><Link className="button" to="/services">Back to services</Link></div></main>;
  const related = services.filter(item => item.category === service.category && item.id !== service.id).slice(0, 2);
  return <main className="section-pad"><div className="container">
    <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/services">Services</Link> / {service.name}</div>
    <div className="detail-grid"><div className="detail-image"><img src={service.image} alt={service.name}/></div><div className="detail-copy"><span className="eyebrow">{service.category} · {service.duration} MINUTES</span><h1>{service.name}</h1><p className="detail-price">{formatPrice(service.price)}</p><p>{service.description}</p><h3>Your treatment includes</h3><ul className="check-list">{service.includes.map(item=><li key={item}>✓ {item}</li>)}</ul><div className="detail-meta"><span>◷ {service.duration} minutes</span><span>♡ Personalised care</span></div><Link to={`/booking?service=${service.slug}`} className="button">Book this service <span>↗</span></Link><p className="fine-print">Prices shown are demonstration prices in Sri Lankan rupees.</p></div></div>
    {related.length>0 && <section className="related-section"><div className="section-heading"><div><span className="eyebrow">YOU MAY ALSO LIKE</span><h2>Related <em>rituals.</em></h2></div></div><div className="service-grid">{related.map(item=><ServiceCard key={item.id} service={item}/>)}</div></section>}
  </div></main>;
}
