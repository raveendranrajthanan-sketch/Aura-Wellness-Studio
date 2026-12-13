
import React, { useMemo, useState } from "react";
import { categories, services } from "../constants/data";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router-dom";
import { useSelection } from "../context/SelectionContext";

export default function ServicesPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recommended");
  const { selectedServices } = useSelection();

  const visible = useMemo(() => {
    let result = services.filter(
      (service) =>
        (category === "All" || service.category === category) &&
        `${service.name} ${service.description} ${service.category}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
    );

    if (sort === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "duration") {
      result = [...result].sort((a, b) => a.duration - b.duration);
    }

    return result;
  }, [category, search, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("recommended");
  };

  return (
    <main className="service-page"> 

    <section className="page-hero compact services-hero">
      <div className="container services-hero-grid">
        <div className="services-hero-content">
          <span className="eyebrow light-eyebrow">
            THE TREATMENT MENU
          </span>

          <h1>
            Find your <em>feel-good ritual.</em>
          </h1>

          <p>
            Thoughtfully selected treatments for skin, body, hair and wellbeing.
          </p>
        </div>
      </div>
    </section>


      <section className="section-pad">
        <div className="container">
          <div className="filter-toolbar">
            <div className="filter-categories">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={
                    category === item
                      ? "filter-chip selected"
                      : "filter-chip"
                  }
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="filter-controls">
              <input
                type="search"
                aria-label="Search services"
                placeholder="Search treatments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                aria-label="Sort services"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="duration">Shortest first</option>
              </select>
            </div>
          </div>

          <div className="results-line" aria-live="polite">
            {visible.length}{" "}
            {visible.length === 1 ? "treatment" : "treatments"} found
          </div>

          {selectedServices.length > 0 && (
            <div className="selection-summary" role="status">
              <div><strong>{selectedServices.length} service{selectedServices.length === 1 ? "" : "s"} selected</strong><span>Continue when you're ready to book.</span></div>
              <Link to="/booking" className="button">Continue to booking →</Link>
            </div>
          )}

          {visible.length > 0 ? (
            <div className="service-grid">
              {visible.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>✦</span>
              <h2>No treatments found</h2>
              <p>
                Try another search or choose a different category.
              </p>
              <button
                type="button"
                className="button"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
