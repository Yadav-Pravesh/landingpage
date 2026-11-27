import React, { useState, useRef, useMemo } from "react";
import "../styles/MedicalBoard.css";
import doctorImg from "../assets/dr.dominic.jpg";
import {
  FaMapMarkerAlt,
  FaStethoscope,
  FaStar,
  FaSearch,
  FaRegHeart,
  FaHeart,
  FaCheckCircle,
  FaTimes,
} from "react-icons/fa";

/* Sample data — replace with your API response later */
const DOCTORS = [
  {
    id: 1,
    name: "Dr. Dominic Stonehart",
    category: "Cardiology",
    title: "Cardiologist",
    years: 15,
    hospital: "Fortis Hospital, Mumbai",
    expertise: [
      "Interventional Cardiology",
      "Heart Failure Management",
      "Preventive Cardiology",
    ],
    rating: 4.9,
    reviews: 842,
    availability: "Available today",
  },
  {
    id: 2,
    name: "Dr. Meera Iyer",
    category: "Cardiology",
    title: "Cardiac Electrophysiologist",
    years: 12,
    hospital: "Lotus Heart Institute, Delhi NCR",
    expertise: ["Electrophysiology", "Cardiac Imaging", "Hypertension"],
    rating: 4.8,
    reviews: 516,
    availability: "Available tomorrow",
  },
  {
    id: 3,
    name: "Dr. Arjun Malhotra",
    category: "Orthopedics",
    title: "Orthopedic Surgeon",
    years: 18,
    hospital: "Cedar Valley Medical Centre, Bengaluru",
    expertise: ["Joint Replacement", "Sports Injury", "Spine Care"],
    rating: 4.9,
    reviews: 1103,
    availability: "Available today",
  },
  {
    id: 4,
    name: "Dr. Kavita Rao",
    category: "Orthopedics",
    title: "Orthopedic Specialist",
    years: 10,
    hospital: "Sagar Multispecialty Hospital, Mumbai",
    expertise: ["Arthroscopy", "Fracture Care", "Rehabilitation"],
    rating: 4.6,
    reviews: 389,
    availability: "Available tomorrow",
  },
  {
    id: 5,
    name: "Dr. Sana Qureshi",
    category: "Pediatrics",
    title: "Pediatrician",
    years: 14,
    hospital: "Meridian Children's Hospital, Mumbai",
    expertise: ["Child Development", "Immunization", "Neonatal Care"],
    rating: 4.9,
    reviews: 1420,
    availability: "Available today",
  },
  {
    id: 6,
    name: "Dr. Rohan Deshmukh",
    category: "Pediatrics",
    title: "Pediatric Specialist",
    years: 9,
    hospital: "Aarogya Care Hospital, Noida",
    expertise: ["Childhood Allergies", "Asthma", "Nutrition"],
    rating: 4.5,
    reviews: 274,
    availability: "Available this week",
  },
  {
    id: 7,
    name: "Dr. Vikram Sethi",
    category: "Neurology",
    title: "Neurologist",
    years: 20,
    hospital: "Cedar Valley Medical Centre, Bengaluru",
    expertise: ["Stroke Care", "Epilepsy", "Movement Disorders"],
    rating: 4.9,
    reviews: 967,
    availability: "Available tomorrow",
  },
  {
    id: 8,
    name: "Dr. Ananya Bose",
    category: "Neurology",
    title: "Neurologist",
    years: 11,
    hospital: "Lotus Heart Institute, Delhi NCR",
    expertise: ["Migraine", "Neuro-immunology", "Memory Disorders"],
    rating: 4.7,
    reviews: 438,
    availability: "Available today",
  },
  {
    id: 9,
    name: "Dr. Priya Nambiar",
    category: "Obstetrics & Gynecology",
    title: "Obstetrician & Gynecologist",
    years: 16,
    hospital: "Aarogya Care Hospital, Noida",
    expertise: ["High-risk Pregnancy", "Laparoscopic Surgery", "Fertility Care"],
    rating: 4.8,
    reviews: 1260,
    availability: "Available today",
  },
  {
    id: 10,
    name: "Dr. Farah Khan",
    category: "Obstetrics & Gynecology",
    title: "Gynecologist",
    years: 13,
    hospital: "Sagar Multispecialty Hospital, Mumbai",
    expertise: ["Prenatal Care", "PCOS Management", "Menopause Care"],
    rating: 4.7,
    reviews: 702,
    availability: "Available this week",
  },
  {
    id: 11,
    name: "Dr. Nikhil Joshi",
    category: "Otorhinolaryngology",
    title: "ENT Surgeon",
    years: 12,
    hospital: "Sagar Multispecialty Hospital, Mumbai",
    expertise: ["Sinus Surgery", "Hearing Disorders", "Head & Neck Surgery"],
    rating: 4.6,
    reviews: 351,
    availability: "Available tomorrow",
  },
  {
    id: 12,
    name: "Dr. Latha Menon",
    category: "Otorhinolaryngology",
    title: "ENT Specialist",
    years: 8,
    hospital: "Cedar Valley Medical Centre, Bengaluru",
    expertise: ["Voice Disorders", "Sleep Apnea", "Pediatric ENT"],
    rating: 4.5,
    reviews: 198,
    availability: "Available today",
  },
  {
    id: 13,
    name: "Dr. Aditya Verma",
    category: "Plastic & Reconstructive Surgery",
    title: "Plastic Surgeon",
    years: 17,
    hospital: "Lotus Heart Institute, Delhi NCR",
    expertise: ["Reconstructive Surgery", "Burn Care", "Hand Surgery"],
    rating: 4.8,
    reviews: 624,
    availability: "Available this week",
  },
  {
    id: 14,
    name: "Dr. Isha Kapoor",
    category: "Plastic & Reconstructive Surgery",
    title: "Reconstructive Surgeon",
    years: 11,
    hospital: "Meridian Children's Hospital, Mumbai",
    expertise: ["Cleft Repair", "Microsurgery", "Scar Revision"],
    rating: 4.7,
    reviews: 287,
    availability: "Available tomorrow",
  },
];

const ALL = "All specialties";
const CATEGORIES = [
  ALL,
  "Cardiology",
  "Orthopedics",
  "Pediatrics",
  "Neurology",
  "Obstetrics & Gynecology",
  "Otorhinolaryngology",
  "Plastic & Reconstructive Surgery",
];

const MedicalBoard = () => {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [saved, setSaved] = useState([]);

  /* Drag-to-scroll for the specialty chips */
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

  const handleChipClick = (cat) => {
    if (moved.current) {
      moved.current = false; // it was a drag, not a click
      return;
    }
    setActiveCategory(cat);
  };

  const toggleSave = (id) =>
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const categoryCount = (cat) =>
    cat === ALL
      ? DOCTORS.length
      : DOCTORS.filter((d) => d.category === cat).length;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = DOCTORS.filter((d) => {
      const matchCat = activeCategory === ALL || d.category === activeCategory;
      const matchQuery =
        !q ||
        [d.name, d.title, d.category, d.hospital, ...d.expertise]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchCat && matchQuery;
    });
    if (sortBy === "experience") list = [...list].sort((a, b) => b.years - a.years);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, query, sortBy]);

  const hasFilters = activeCategory !== ALL || query.trim();

  const clearAll = () => {
    setActiveCategory(ALL);
    setQuery("");
  };

  return (
    <div className="mb-page">
      {/* Banner */}
      <section className="mb-banner">
        <div className="mb-container">
          <div className="mb-banner-content">
            <h1>Medical Board</h1>
            <p>
              Empowering hospitals, physicians, and patients with real-time
              communication and clinical collaboration—because better care
              starts with better connection.
            </p>
          </div>
        </div>
      </section>

      {/* Floating search + specialty panel */}
      <div className="mb-container">
        <div className="mb-finder" role="search">
          <label className="mb-search">
            <FaSearch aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by doctor, condition, specialty or hospital"
              aria-label="Search doctors"
            />
            {query && (
              <button
                type="button"
                className="mb-search-clear"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <FaTimes />
              </button>
            )}
          </label>

          <div
            className="mb-chips"
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={stopDrag}
            onMouseUp={stopDrag}
            onMouseMove={handleMouseMove}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`mb-chip ${activeCategory === cat ? "active" : ""}`}
                onClick={() => handleChipClick(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
                <span className="mb-chip-count">{categoryCount(cat)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-container">
        {/* Heading */}
        <div className="mb-heading">
          <div>
            <h2>Meet Our Doctor Team</h2>
            <p>
              Experienced specialists from our partner hospitals. Book a visit
              or send a medical query before you decide.
            </p>
          </div>

          <div className="mb-sort">
            <label htmlFor="mb-sort-select">Sort by</label>
            <select
              id="mb-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="experience">Most experienced</option>
              <option value="rating">Highest rated</option>
            </select>
          </div>
        </div>

        <p className="mb-count" aria-live="polite">
          Showing <strong>{results.length}</strong>{" "}
          {results.length === 1 ? "doctor" : "doctors"}
          {hasFilters && (
            <button type="button" className="mb-clear" onClick={clearAll}>
              Clear filters
            </button>
          )}
        </p>

        {/* Grid */}
        {results.length > 0 ? (
          <div className="mb-grid">
            {results.map((doc, i) => {
              const isSaved = saved.includes(doc.id);
              const today = doc.availability === "Available today";
              return (
                <article className="mb-card" key={doc.id} style={{ "--i": i }}>
                  <div className="mb-card-media">
                    <img src={doctorImg} alt={doc.name} />
                    <span className="mb-badge">{doc.years}+ years experience</span>
                    <button
                      type="button"
                      className={`mb-save ${isSaved ? "on" : ""}`}
                      onClick={() => toggleSave(doc.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? "Remove from saved" : "Save doctor"}
                    >
                      {isSaved ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    <span className="mb-rating">
                      <FaStar aria-hidden="true" />
                      {doc.rating.toFixed(1)}
                      <small>({doc.reviews.toLocaleString("en-IN")})</small>
                    </span>
                  </div>

                  <div className="mb-card-body">
                    <div className="mb-title-row">
                      <h3>
                        {doc.name}
                        <FaCheckCircle
                          className="mb-verified"
                          title="Verified doctor"
                          aria-label="Verified doctor"
                        />
                      </h3>
                      <button
                        type="button"
                        className="mb-profile-link"
                        onClick={() => alert(`Viewing ${doc.name}'s profile`)}
                      >
                        View profile
                      </button>
                    </div>

                    <p className="mb-role">{doc.title}</p>

                    <ul className="mb-meta">
                      <li>
                        <FaMapMarkerAlt aria-hidden="true" />
                        <span>{doc.hospital}</span>
                      </li>
                      <li>
                        <FaStethoscope aria-hidden="true" />
                        <span>
                          <strong>Specializes in</strong>
                        </span>
                      </li>
                    </ul>

                    <ul className="mb-tags">
                      {doc.expertise.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>

                    <p className={`mb-available ${today ? "now" : ""}`}>
                      <i className="mb-dot" aria-hidden="true" />
                      {doc.availability}
                    </p>

                    <div className="mb-actions">
                      <button type="button" className="mb-btn primary">
                        Book an appointment
                      </button>
                      <button type="button" className="mb-btn ghost">
                        Send medical query
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mb-empty">
            <h3>No doctors match these filters</h3>
            <p>Try another specialty, or search with fewer words.</p>
            <button type="button" className="mb-btn primary" onClick={clearAll}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalBoard;