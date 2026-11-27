import React from "react";
import "../styles/HeroSection.css";
import doctorsImage from "../assets/doctors.png";
import bgImage from "../assets/hero-bg.png";

const HeroSection = () => {
  return (
    <section
      className="hero-container"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="hero-overlay">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Where Doctors Collaborate,
            <br />
            Patients Thrive
          </h1>

          <p className="hero-subtitle">
            Empowering hospitals, physicians, and patients with real-time
            communication and clinical collaboration—because better care
            starts with better connection.
          </p>

          <div className="hero-buttons">
            <button className="join-btn">Join Our Network</button>
            <button className="see-btn">See How It Works</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v14" />
                  <path d="M15 11h4a2 2 0 0 1 2 2v8" />
                  <path d="M3 21h18M9 9v6M6 12h6" />
                </svg>
              </span>
              <div>
                <h3>10,000+</h3>
                <p>Hospitals connected</p>
              </div>
            </div>

            <div className="stat">
              <span className="stat-icon orange">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3v6a4 4 0 0 0 8 0V3" />
                  <path d="M10 13v2a5 5 0 0 0 10 0v-1" />
                  <circle cx="20" cy="11" r="2" />
                </svg>
              </span>
              <div>
                <h3>10K+</h3>
                <p>Doctors connected</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-image">
          <img src={doctorsImage} alt="Doctors" />
          <div className="hero-chip">
            <span className="chip-dot" />
            <div>
              Doctors online now
              <small>Real-time case discussion</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;