import React, { useState, useEffect, useCallback } from "react";
import "../styles/PatientTestimonials.css";
import img1 from "../assets/patient1.png";
import img2 from "../assets/patient2.png";
import img3 from "../assets/patient3.png";

const AUTO_SLIDE_MS = 5000;

const testimonialsData = [
  {
    message:
      "Dr. Stonehart is not only a great cardiologist but also a kind human being. He explained my condition clearly, eased my fears, and guided me through successful treatment.",
    name: "Sarah Thomas",
    location: "Mumbai",
    image: img1,
  },
  {
    message:
      "The doctor was very patient and attentive, making sure I understood every step of the process. I felt cared for and supported throughout.",
    name: "Amit Verma",
    location: "Delhi",
    image: img2,
  },
  {
    message:
      "Thanks to the expertise and dedication, my health improved drastically. I highly recommend their services.",
    name: "Priya Singh",
    location: "Bangalore",
    image: img3,
  },
];

const QuoteIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9.6 5C6.5 6.3 4 9.3 4 13.2V19h6.4v-6.4H7.1c.1-2.1 1.2-3.7 3.1-4.6L9.6 5zm9 0c-3.1 1.3-5.6 4.3-5.6 8.2V19h6.4v-6.4h-3.3c.1-2.1 1.2-3.7 3.1-4.6L18.6 5z" />
  </svg>
);

const StarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2z" />
  </svg>
);

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
);

const Arrow = ({ dir = "right" }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ transform: dir === "left" ? "rotate(180deg)" : "none" }}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function PatientTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = testimonialsData.length;
  const current = testimonialsData[currentIndex];

  const next = useCallback(
    () => setCurrentIndex((p) => (p + 1) % total),
    [total]
  );
  const prev = () => setCurrentIndex((p) => (p - 1 + total) % total);

  // Auto-slide (hover par pause, manual click par timer reset)
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(next, AUTO_SLIDE_MS);
    return () => clearTimeout(timer);
  }, [currentIndex, paused, next]);

  return (
    <section className="pt-bg-custom">
      <div className="pt-container">
        <div className="pt-header">
          <div>
            <span className="pt-eyebrow">Real Stories</span>
            <h2 className="pt-title-custom">
              Patients <span>Testimonials</span>
            </h2>
            <p className="pt-subtitle-custom">
              Learn from leading doctors and specialists through focused,
              digestible video content.
            </p>
          </div>

          <div className="pt-controls">
            <span className="pt-counter">
              <b>{String(currentIndex + 1).padStart(2, "0")}</b> /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button className="pt-btn" onClick={prev} aria-label="Previous">
              <Arrow dir="left" />
            </button>
            <button
              className="pt-btn pt-btn-primary"
              onClick={next}
              aria-label="Next"
            >
              <Arrow />
            </button>
          </div>
        </div>

        <div
          className="pt-slider-custom"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="pt-card-custom">
            <span className="pt-card-glow" />

            <div className="pt-text-section" key={currentIndex}>
              <div className="pt-quote-badge">
                <QuoteIcon />
              </div>

              <div className="pt-stars">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              <p className="pt-message-custom">{current.message}</p>

              <div className="pt-author">
                <div className="pt-avatar">{current.name.charAt(0)}</div>
                <div>
                  <h4 className="pt-name-custom">{current.name}</h4>
                  <p className="pt-location-custom">
                    <PinIcon /> {current.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-image-wrapper" key={`img-${currentIndex}`}>
              <span className="pt-image-ring" />
              <img
                src={current.image}
                alt={current.name}
                className="pt-image-custom"
              />
            </div>

            {/* Progress bar */}
            <div className="pt-progress">
              <span
                key={`bar-${currentIndex}`}
                className={paused ? "paused" : ""}
                style={{ animationDuration: `${AUTO_SLIDE_MS}ms` }}
              />
            </div>
          </div>

          <div className="pt-dots-custom">
            {testimonialsData.map((_, idx) => (
              <span
                key={idx}
                className={`pt-dot-custom ${currentIndex === idx ? "active" : ""}`}
                onClick={() => setCurrentIndex(idx)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}