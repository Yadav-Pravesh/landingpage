import React, { useState, useRef, useEffect, useCallback } from "react";
import "../styles/EmpoweringDoctors.css";

// ✅ Image imports
import image1 from "../assets/newvideo.png";
import image2 from "../assets/newimage.png";

const images = {
  doctor: [
    { id: 1, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image1 },
    { id: 2, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image2 },
    { id: 3, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image1 },
    { id: 4, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image1 },
    { id: 5, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image2 },
    { id: 6, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image1 },
    { id: 7, title: "Doctor Mike hosts the AMA Tribute to the Medical School Class of 2023", author: "Doctor Malik", image: image1 },
  ],
  patients: [
    { id: 1, title: "Patient Education on Heart Health", author: "Dr. Sarah", image: image2 },
    { id: 2, title: "Healthy Lifestyle Tips for Patients", author: "Dr. James", image: image1 },
    { id: 3, title: "Diabetes Care Awareness", author: "Dr. John", image: image2 },
    { id: 4, title: "Managing High Blood Pressure", author: "Dr. Lee", image: image1 },
    { id: 5, title: "Diabetes Care Awareness", author: "Dr. John", image: image2 },
    { id: 6, title: "Managing High Blood Pressure", author: "Dr. Lee", image: image1 },
    { id: 7, title: "Diabetes Care Awareness", author: "Dr. John", image: image2 },
  ],
};

const TABS = [
  { id: "doctor", label: "For Doctors" },
  { id: "patients", label: "For Patients" },
];

// "Doctor Malik" -> "M", "Dr. Sarah Khan" -> "SK"
const getInitials = (name) =>
  name
    .replace(/^(Dr\.?|Doctor)\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const Arrow = ({ dir }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    aria-hidden="true"
    style={{ transform: dir === "left" ? "scaleX(-1)" : "none" }}
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EmpoweringDoctors = () => {
  const [activeTab, setActiveTab] = useState("doctor");
  const [scrollState, setScrollState] = useState({
    canPrev: false,
    canNext: true,
    thumbWidth: 30,
    thumbLeft: 0,
  });
  const [dragging, setDragging] = useState(false);

  const railRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0 });

  /* Keeps arrows, edge-fade and progress bar in sync with the rail */
  const updateScroll = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const thumbWidth = Math.min(100, (el.clientWidth / el.scrollWidth) * 100);
    const thumbLeft = max > 0 ? (el.scrollLeft / max) * (100 - thumbWidth) : 0;
    setScrollState({
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft < max - 4,
      thumbWidth,
      thumbLeft,
    });
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (el) el.scrollLeft = 0;
    updateScroll();
  }, [activeTab, updateScroll]);

  useEffect(() => {
    window.addEventListener("resize", updateScroll);
    return () => window.removeEventListener("resize", updateScroll);
  }, [updateScroll]);

  const scrollByPage = (dir) => {
    const el = railRef.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  /* Drag-to-scroll for mouse users (touch already swipes natively) */
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = railRef.current;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft };
    setDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    railRef.current.scrollLeft =
      drag.current.startScroll - (e.clientX - drag.current.startX);
  };

  const endDrag = () => {
    drag.current.active = false;
    setDragging(false);
  };

  const items = images[activeTab];

  return (
    <section className="empowering-container">
      <div className="empowering-panel">
        {/* Header */}
        <div className="empowering-header">
          <div className="empowering-header-left">
            <h2 className="empowering-title">
              Empowering Doctors with Evidence-Based Knowledge
            </h2>
            <p className="empowering-subtitle">
              Learn from leading doctors and specialists through focused,
              digestible image content.
            </p>
          </div>

          <div className="empowering-tabs" role="tablist" aria-label="Audience">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`empowering-tab ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                <span className="empowering-tab-count">
                  {images[tab.id].length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Rail */}
        <div
          ref={railRef}
          className={`empowering-rail ${dragging ? "is-dragging" : ""}`}
          data-can-prev={scrollState.canPrev}
          data-can-next={scrollState.canNext}
          role="region"
          aria-label="Content slider"
          tabIndex={0}
          onScroll={updateScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <ul className="empowering-track" key={activeTab}>
            {items.map((item, index) => (
              <li
                key={item.id}
                className={`empowering-card ${index === 0 ? "is-featured" : ""}`}
              >
                <div className="empowering-image-wrapper">
                  <img src={item.image} alt={item.title} draggable="false" />
                  <span className="empowering-author-chip">
                    <span className="empowering-avatar" aria-hidden="true">
                      {getInitials(item.author)}
                    </span>
                    {item.author}
                  </span>
                </div>
                <h3 className="empowering-image-title">{item.title}</h3>
              </li>
            ))}
          </ul>
        </div>

        {/* Controls */}
        <div className="empowering-controls">
          <div className="empowering-progress" aria-hidden="true">
            <span
              className="empowering-progress-thumb"
              style={{
                width: `${scrollState.thumbWidth}%`,
                left: `${scrollState.thumbLeft}%`,
              }}
            />
          </div>

          <div className="empowering-arrows">
            <button
              className="empowering-arrow"
              onClick={() => scrollByPage(-1)}
              disabled={!scrollState.canPrev}
              aria-label="Scroll left"
            >
              <Arrow dir="left" />
            </button>
            <button
              className="empowering-arrow empowering-arrow--primary"
              onClick={() => scrollByPage(1)}
              disabled={!scrollState.canNext}
              aria-label="Scroll right"
            >
              <Arrow dir="right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmpoweringDoctors;