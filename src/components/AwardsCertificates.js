import React, { useState, useRef } from "react";
import "../styles/AwardsCertificates.css";
import award1 from "../assets/award1.png";
import award2 from "../assets/award2.png";
import award3 from "../assets/award3.png";

const awards = [
  {
    id: 1,
    image: award1,
    title: "Best Cardiologist 2022",
    organization: "Indian Medical Association",
    description:
      "Received multiple awards for excellence in cardiology and patient care, including recognition for clinical innovation and compassionate service. The work continues to be honored by leading medical associations.",
    date: "15/05/2022",
    certificate: "#",
  },
  {
    id: 2,
    image: award2,
    title: "Excellence in Heart Surgery 2021",
    organization: "Global Health Summit",
    description:
      "Awarded for outstanding contribution to cardiovascular surgery and innovations that improved patient outcomes worldwide.",
    date: "10/12/2021",
    certificate: "#",
  },
  {
    id: 3,
    image: award3,
    title: "National Healthcare Leadership 2020",
    organization: "Ministry of Health",
    description:
      "Recognized for leadership in healthcare services and initiatives to improve cardiac treatments across the country.",
    date: "20/08/2020",
    certificate: "#",
  },
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// "15/05/2022" -> { day: "15", month: "May", year: "2022" }
const parseDate = (value) => {
  const [day, month, year] = value.split("/");
  return { day, month: MONTHS[Number(month) - 1], year };
};

const MedalIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
    <path d="M8 2h3l1 5-3 1-3-4 2-2Z" fill="currentColor" opacity=".35" />
    <path d="M16 2h-3l-1 5 3 1 3-4-2-2Z" fill="currentColor" opacity=".35" />
    <circle cx="12" cy="15" r="6" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="m12 11.9 .95 1.93 2.13.31-1.54 1.5.36 2.12L12 16.76l-1.9 1 .36-2.12-1.54-1.5 2.13-.31L12 11.9Z"
      fill="currentColor"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const ArrowIcon = ({ dir = "right" }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    aria-hidden="true"
    style={{ transform: dir === "left" ? "scaleX(-1)" : "none" }}
  >
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
    <path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function AwardsCertificates() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next"); // drives slide animation
  const touchStartX = useRef(null);

  const goTo = (index, dir) => {
    setDirection(dir);
    setCurrent(index);
  };

  const nextSlide = () =>
    goTo(current === awards.length - 1 ? 0 : current + 1, "next");

  const prevSlide = () =>
    goTo(current === 0 ? awards.length - 1 : current - 1, "prev");

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) delta < 0 ? nextSlide() : prevSlide();
    touchStartX.current = null;
  };

  const award = awards[current];
  const { day, month, year } = parseDate(award.date);
  const pad = (n) => String(n).padStart(2, "0");

  return (
    <section
      className="ac-wrapper"
      aria-roledescription="carousel"
      aria-label="Awards and certifications"
      onKeyDown={handleKeyDown}
    >
      <div className="ac-header">
        <h2>Awards &amp; Certification</h2>
        <p>
          Recognition from leading medical bodies for clinical excellence,
          innovation and patient care.
        </p>
      </div>

      <div className="ac-card-container">
        <article
          key={award.id}
          className={`ac-card ac-enter-${direction}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          aria-live="polite"
        >
          {/* Giant year sits behind the content as the signature element */}
          <span className="ac-year-bg" aria-hidden="true">
            {year}
          </span>

          <figure className="ac-media">
            <img src={award.image} alt={award.title} className="ac-image" />
            <figcaption className="ac-badge">
              <MedalIcon />
              <span>{year}</span>
            </figcaption>
          </figure>

          <div className="ac-content">
            <p className="ac-org">{award.organization}</p>
            <h3 className="ac-title">{award.title}</h3>
            <p className="ac-desc">{award.description}</p>

            <div className="ac-meta">
              <span className="ac-date">
                <CalendarIcon />
                <time>
                  {day} {month} {year}
                </time>
              </span>
            </div>

            <a
              href={award.certificate}
              target="_blank"
              rel="noopener noreferrer"
              className="ac-link"
            >
              View Certificate
              <ExternalIcon />
            </a>
          </div>
        </article>

        <div className="ac-controls">
          <div className="ac-progress" role="tablist" aria-label="Choose award">
            {awards.map((a, i) => (
              <button
                key={a.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Show award ${i + 1}: ${a.title}`}
                className={`ac-segment ${i === current ? "is-active" : ""}`}
                onClick={() => goTo(i, i > current ? "next" : "prev")}
              />
            ))}
          </div>

          <span className="ac-counter" aria-hidden="true">
            <strong>{pad(current + 1)}</strong> / {pad(awards.length)}
          </span>

          <div className="ac-nav-buttons">
            <button
              className="ac-nav-btn"
              onClick={prevSlide}
              aria-label="Previous award"
            >
              <ArrowIcon dir="left" />
            </button>
            <button
              className="ac-nav-btn ac-nav-btn--primary"
              onClick={nextSlide}
              aria-label="Next award"
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}