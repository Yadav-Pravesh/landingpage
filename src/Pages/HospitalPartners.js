import React, { useState, useRef, useMemo } from "react";
import "../styles/HospitalPartners.css";
import {
  FaMapMarkerAlt,
  FaGlobe,
  FaClock,
  FaStar,
  FaSearch,
  FaRegHeart,
  FaHeart,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa";

const hospitalImg = require("../assets/hospital.png");

/* Sample data — replace with your API response later */
const HOSPITALS = [
  {
    id: 1,
    name: "NovaCare Hospital",
    tags: ["Multi-specialty", "Tertiary care"],
    city: "Los Angeles",
    country: "USA",
    address: "123 Health Blvd, Los Angeles, CA",
    hours: "Open 24/7",
    website: "www.novacarehealth.com",
    rating: 4.8,
    reviews: 1240,
  },
  {
    id: 2,
    name: "Lotus Heart Institute",
    tags: ["Cardiology", "Cardiac surgery"],
    city: "Delhi NCR",
    country: "India",
    address: "Sector 14, Gurugram, Haryana",
    hours: "Open 24/7",
    website: "www.novacarehealth.com",
    rating: 4.9,
    reviews: 980,
  },
  {
    id: 3,
    name: "Sagar Multispecialty Hospital",
    tags: ["Multi-specialty", "Trauma care"],
    city: "Mumbai",
    country: "India",
    address: "Andheri West, Mumbai, Maharashtra",
    hours: "Open 24/7",
    website: "www.novacarehealth.com",
    rating: 4.7,
    reviews: 2105,
  },
  {
    id: 4,
    name: "Cedar Valley Medical Centre",
    tags: ["Neurology", "Orthopaedics"],
    city: "Bengaluru",
    country: "India",
    address: "Indiranagar, Bengaluru, Karnataka",
    hours: "8:00 AM – 10:00 PM",
    website: "www.novacarehealth.com",
    rating: 4.6,
    reviews: 764,
  },
  {
    id: 5,
    name: "Aarogya Care Hospital",
    tags: ["General medicine", "Maternity"],
    city: "Noida",
    country: "India",
    address: "Sector 62, Noida, Uttar Pradesh",
    hours: "Open 24/7",
    website: "www.novacarehealth.com",
    rating: 4.5,
    reviews: 612,
  },
  {
    id: 6,
    name: "Orchid Cancer Centre",
    tags: ["Oncology", "Radiation therapy"],
    city: "Bengaluru",
    country: "India",
    address: "Whitefield, Bengaluru, Karnataka",
    hours: "7:00 AM – 9:00 PM",
    website: "www.novacarehealth.com",
    rating: 4.9,
    reviews: 530,
  },
  {
    id: 7,
    name: "Meridian Children's Hospital",
    tags: ["Paediatrics", "Neonatal care"],
    city: "Mumbai",
    country: "India",
    address: "Powai, Mumbai, Maharashtra",
    hours: "Open 24/7",
    website: "www.novacarehealth.com",
    rating: 4.8,
    reviews: 1432,
  },
  {
    id: 8,
    name: "Thames Royal Clinic",
    tags: ["Multi-specialty", "Diagnostics"],
    city: "London",
    country: "UK",
    address: "45 Kensington Rd, London",
    hours: "8:00 AM – 8:00 PM",
    website: "www.novacarehealth.com",
    rating: 4.7,
    reviews: 389,
  },
  {
    id: 9,
    name: "Maple Leaf General Hospital",
    tags: ["Emergency care", "Surgery"],
    city: "Toronto",
    country: "Canada",
    address: "200 Queen St W, Toronto, ON",
    hours: "Open 24/7",
    website: "www.novacarehealth.com",
    rating: 4.6,
    reviews: 871,
  },
];

const CITIES = ["All cities", "Delhi NCR", "Mumbai", "Bengaluru", "Noida"];
const COUNTRIES = ["All countries", "India", "USA", "UK", "Canada"];

export default function HospitalPartners() {
  const [activeCity, setActiveCity] = useState("All cities");
  const [country, setCountry] = useState("All countries");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [saved, setSaved] = useState([]);

  /* Drag-to-scroll for the city chips */
  const scrollRef = useRef(null);
  const isDown = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e) => {
    isDown.current = true;
    moved.current = false;
    scrollRef.current.classList.add("dragging");
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };

  const stopDrag = () => {
    isDown.current = false;
    if (scrollRef.current) scrollRef.current.classList.remove("dragging");
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = x - startX.current;
    if (Math.abs(walk) > 5) moved.current = true;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleChipClick = (city) => {
    if (moved.current) {
      moved.current = false;
      return; // it was a drag, not a click
    }
    setActiveCity(city);
  };

  const toggleSave = (id) =>
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const cityCount = (city) =>
    city === "All cities"
      ? HOSPITALS.length
      : HOSPITALS.filter((h) => h.city === city).length;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = HOSPITALS.filter((h) => {
      const matchCity = activeCity === "All cities" || h.city === activeCity;
      const matchCountry = country === "All countries" || h.country === country;
      const matchQuery =
        !q ||
        [h.name, h.city, h.address, ...h.tags].join(" ").toLowerCase().includes(q);
      return matchCity && matchCountry && matchQuery;
    });
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCity, country, query, sortBy]);

  const hasFilters =
    activeCity !== "All cities" || country !== "All countries" || query.trim();

  const clearAll = () => {
    setActiveCity("All cities");
    setCountry("All countries");
    setQuery("");
  };

  return (
    <div className="hp-page">
      {/* Banner */}
      <section className="hp-banner">
        <div className="hp-container">
          <div className="hp-banner-content">
            <h1>Hospital Partners</h1>
            <p>
              Empowering hospitals, physicians, and patients with real-time
              communication and clinical collaboration—because better care
              starts with better connection.
            </p>
          </div>
        </div>
      </section>

      {/* Floating search + filter panel */}
      <div className="hp-container">
        <div className="hp-finder" role="search">
          <div className="hp-finder-row">
            <label className="hp-search">
              <FaSearch aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by hospital, specialty or area"
                aria-label="Search hospitals"
              />
              {query && (
                <button
                  type="button"
                  className="hp-search-clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </label>

            <div className="hp-select">
              <FaMapMarkerAlt aria-hidden="true" />
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                aria-label="Select country"
              >
                {COUNTRIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div
            className="hp-chips"
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={stopDrag}
            onMouseUp={stopDrag}
            onMouseMove={handleMouseMove}
          >
            {CITIES.map((city) => (
              <button
                key={city}
                type="button"
                className={`hp-chip ${activeCity === city ? "active" : ""}`}
                onClick={() => handleChipClick(city)}
                aria-pressed={activeCity === city}
              >
                {city}
                <span className="hp-chip-count">{cityCount(city)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section heading */}
      <div className="hp-container">
        <div className="hp-heading">
          <div>
            <h2>Meet Our Hospital Partners</h2>
            <p>
              Verified hospitals you can book with directly, or reach out to for
              a treatment opinion.
            </p>
          </div>

          <div className="hp-sort">
            <label htmlFor="hp-sort-select">Sort by</label>
            <select
              id="hp-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Highest rated</option>
              <option value="name">Name (A–Z)</option>
            </select>
          </div>
        </div>

        <p className="hp-count" aria-live="polite">
          Showing <strong>{results.length}</strong>{" "}
          {results.length === 1 ? "hospital" : "hospitals"}
          {hasFilters && (
            <button type="button" className="hp-clear" onClick={clearAll}>
              Clear filters
            </button>
          )}
        </p>

        {/* Grid */}
        {results.length > 0 ? (
          <div className="hp-grid">
            {results.map((h, i) => {
              const isSaved = saved.includes(h.id);
              const is247 = h.hours.includes("24/7");
              return (
                <article
                  className="hp-card"
                  key={h.id}
                  style={{ "--i": i }}
                >
                  <div className="hp-card-media">
                    <img src={hospitalImg} alt={`${h.name} medical team`} />
                    <span className={`hp-badge ${is247 ? "live" : ""}`}>
                      {is247 && <i className="hp-dot" aria-hidden="true" />}
                      {h.hours}
                    </span>
                    <button
                      type="button"
                      className={`hp-save ${isSaved ? "on" : ""}`}
                      onClick={() => toggleSave(h.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? "Remove from saved" : "Save hospital"}
                    >
                      {isSaved ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <span className="hp-rating">
                      <FaStar aria-hidden="true" />
                      {h.rating.toFixed(1)}
                      <small>({h.reviews.toLocaleString("en-IN")})</small>
                    </span>
                  </div>

                  <div className="hp-card-body">
                    <div className="hp-title-row">
                      <h3>
                        {h.name}
                        <FaCheckCircle
                          className="hp-verified"
                          title="Verified partner"
                          aria-label="Verified partner"
                        />
                      </h3>
                      <a
                        href={`https://${h.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hp-profile-link"
                      >
                        View profile
                      </a>
                    </div>

                    <ul className="hp-tags">
                      {h.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>

                    <ul className="hp-meta">
                      <li>
                        <FaMapMarkerAlt aria-hidden="true" />
                        <span>{h.address}</span>
                      </li>
                      <li>
                        <FaClock aria-hidden="true" />
                        <span>{h.hours}</span>
                      </li>
                      <li>
                        <FaGlobe aria-hidden="true" />
                        <a
                          href={`https://${h.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {h.website}
                        </a>
                      </li>
                    </ul>

                    <div className="hp-actions">
                      <button type="button" className="hp-btn primary">
                        Book appointment
                      </button>
                      <button type="button" className="hp-btn ghost">
                        Send treatment query
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="hp-empty">
            <h3>No hospitals match these filters</h3>
            <p>Try a different city or country, or search with fewer words.</p>
            <button type="button" className="hp-btn primary" onClick={clearAll}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}