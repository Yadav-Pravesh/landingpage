import React, { useState, useEffect, useRef } from "react";
import "../styles/Collaborations.css";

// Import icons from assets
import doctorIcon from "../assets/doctor-icons.png";
import medicalIcon from "../assets/medical-box.png";
import hospitalIcon from "../assets/hospital-icon.png";

// Replace these numbers with the real figures for each country.
// value = number, suffix = "k", "+", etc.
const COUNTRIES = [
  {
    id: "india",
    label: "India",
    stats: {
      doctors: { value: 20, suffix: "k" },
      associations: { value: 20, suffix: "k" },
      hospitals: { value: 20, suffix: "k" },
    },
  },
  {
    id: "ethiopia",
    label: "Ethiopia",
    stats: {
      doctors: { value: 20, suffix: "k" },
      associations: { value: 20, suffix: "k" },
      hospitals: { value: 20, suffix: "k" },
    },
  },
];

const CARDS = [
  { key: "doctors", title: "Doctors", icon: doctorIcon, className: "collab-card-doctors" },
  { key: "associations", title: "Medical Associations", icon: medicalIcon, className: "collab-card-medical" },
  { key: "hospitals", title: "Partner Hospitals", icon: hospitalIcon, className: "collab-card-hospitals" },
];

/* Counts up once when the card scrolls into view */
const CountUp = ({ end, suffix = "", duration = 1200 }) => {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      setValue(end);
      return undefined;
    }

    let raf;
    let started = false;

    const run = () => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        setValue(Math.round(end * (1 - Math.pow(1 - p, 3)))); // ease-out
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

const Collaborations = () => {
  const [activeTab, setActiveTab] = useState("india");
  const activeIndex = COUNTRIES.findIndex((c) => c.id === activeTab);
  const country = COUNTRIES[activeIndex];

  return (
    <section className="collab-section">
      {/* Heading & Subheading */}
      <div className="collab-header">
        <h2 className="collab-title">International Collaborations</h2>
        <p className="collab-subtitle">
          A growing network of doctors, medical associations and partner
          hospitals working with us across countries.
        </p>
      </div>

      {/* Country Tabs */}
      <div
        className="collab-tabs"
        role="tablist"
        aria-label="Select country"
        style={{
          "--tab-count": COUNTRIES.length,
          "--tab-index": activeIndex,
        }}
      >
        <span className="collab-tab-indicator" aria-hidden="true" />
        {COUNTRIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            id={`collab-tab-${c.id}`}
            aria-selected={activeTab === c.id}
            aria-controls="collab-panel"
            className={`collab-tab-btn ${activeTab === c.id ? "active" : ""}`}
            onClick={() => setActiveTab(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Cards (key remounts them so the count-up replays on tab change) */}
      <ul
        className="collab-cards"
        id="collab-panel"
        role="tabpanel"
        aria-labelledby={`collab-tab-${activeTab}`}
        key={activeTab}
      >
        {CARDS.map((card) => {
          const stat = country.stats[card.key];
          return (
            <li key={card.key} className={`collab-card ${card.className}`}>
              <h3 className="collab-card-title">{card.title}</h3>

              <div className="collab-card-bottom">
                <div>
                  <p className="collab-card-number">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="collab-card-caption">in {country.label}</p>
                </div>

                <span className="collab-card-icon-wrap">
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    className="collab-card-icon"
                  />
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Collaborations;