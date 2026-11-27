import React, { useState, useRef } from "react";
import "../styles/AboutUs.css";
import {
  FaShieldAlt,
  FaFlask,
  FaHandshake,
  FaLightbulb,
  FaBullseye,
  FaLinkedinIn,
  FaTwitter,
  FaEnvelope,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import team1 from "../assets/team1.png";
import team2 from "../assets/team2.png";
import team3 from "../assets/team3.png";
import team4 from "../assets/team4.png";
import news1 from "../assets/article1.png";
import news2 from "../assets/article2.png";
import news3 from "../assets/article3.png";

const stats = [
  { value: "500+", label: "Partner Hospitals" },
  { value: "2,000+", label: "Expert Doctors" },
  { value: "50K+", label: "Happy Patients" },
  { value: "15+", label: "Years of Trust" },
];

const values = [
  { icon: <FaShieldAlt />, title: "Safety First", text: "Strict protocols that protect every patient." },
  { icon: <FaFlask />, title: "Precision", text: "Accurate and timely results you can rely on." },
  { icon: <FaHandshake />, title: "Compliance", text: "Meeting every regulatory standard, always." },
  { icon: <FaLightbulb />, title: "Innovation", text: "Smarter tools for better clinical care." },
];

const missionPoints = [
  "Accurate & reliable services",
  "Expert knowledge",
  "Innovative solutions",
  "Trusted quality partner",
];

const team = [team1, team2, team3, team4, team1, team2, team3, team4];

const categories = [
  "Cardiology",
  "Orthopedics",
  "Pediatrics",
  "Neurology",
  "Obstetrics & Gynecology",
  "Otorhinolaryngology",
  "Plastic & Reconstructive Surgery",
];

const newsData = [
  {
    img: news1,
    text: `If you ask yourself what are some of your deal-breakers, AKA non-negotiables, when it comes to dating, there can be a lot of things ranging from personality traits, values, and lifestyle choices to specific boundaries you won't compromise on.`,
  },
  {
    img: news2,
    text: `If you ask yourself what are some of your deal-breakers, AKA non-negotiables, when it comes to dating, these may include honesty, communication, shared values, and respect for your personal boundaries.`,
  },
  {
    img: news3,
    text: `If you ask yourself what are some of your deal-breakers, AKA non-negotiables, when it comes to dating, you might think about things that truly matter to you such as trust, kindness, mutual support, and similar life goals.`,
  },
];

function AboutUs() {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [activeButton, setActiveButton] = useState("Cardiology");

  const newsButtonsRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Mouse drag se horizontal scroll
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - newsButtonsRef.current.offsetLeft;
    scrollLeft.current = newsButtonsRef.current.scrollLeft;
  };
  const stopDrag = () => (isDragging.current = false);
  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - newsButtonsRef.current.offsetLeft;
    newsButtonsRef.current.scrollLeft = scrollLeft.current - (x - startX.current);
  };

  return (
    <div className="about-page">
      {/* ================= Banner ================= */}
      <section className="about-banner">
        <span className="ab-orb ab-orb-1" />
        <span className="ab-orb ab-orb-2" />
        <div className="about-banner-content">
          <div className="ab-breadcrumb">
            Home <b>/</b> <span>About Us</span>
          </div>
          <h1>
            About <span>Us</span>
          </h1>
          <p>
            Empowering hospitals, physicians, and patients with real-time
            communication and clinical collaboration—because better care starts
            with better connection.
          </p>
        </div>
      </section>

      {/* ================= Stats ================= */}
      <section className="ab-stats">
        {stats.map((s) => (
          <div className="ab-stat" key={s.label}>
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </section>

      {/* ================= Who We Are ================= */}
      <section className="ab-container ab-who">
        <div className="ab-who-text">
          <span className="ab-eyebrow">Who We Are</span>
          <h2 className="ab-title">
            Trusted partner in <span>quality & care</span>
          </h2>
          <p>
            We are dedicated to providing reliable testing services across
            various industries, ensuring safety, quality, and compliance. With a
            team of experts and trusted lab partners, we deliver precise and
            timely results, helping our customers meet the highest standards.
          </p>
          <p>
            We work closely with clients to understand their unique needs,
            offering customized solutions that ensure product integrity and
            regulatory compliance. Our focus on innovation, accuracy, and
            customer satisfaction sets us apart as a leader in the testing
            services industry.
          </p>
        </div>

        <div className="ab-values">
          {values.map((v) => (
            <div className="ab-value-card" key={v.title}>
              <div className="ab-value-icon">{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= Mission ================= */}
      <section className="ab-container">
        <div className="ab-mission">
          <span className="ab-mission-glow" />
          <div className="ab-mission-icon">
            <FaBullseye />
          </div>
          <div className="ab-mission-body">
            <span className="ab-eyebrow ab-eyebrow-dark">Our Mission</span>
            <h2>Accurate. Reliable. Timely.</h2>
            <p>
              Our mission is to deliver accurate, reliable, and timely testing
              services that ensure the safety, quality, and compliance of
              products across industries. We strive to provide exceptional value
              through innovative solutions, expert knowledge, and a commitment to
              excellence, helping businesses meet industry standards and protect
              consumer well-being.
            </p>
            <ul>
              {missionPoints.map((p) => (
                <li key={p}>
                  <FaCheckCircle /> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= Team ================= */}
      <section className="ab-container team-section">
        <span className="ab-eyebrow">Our People</span>
        <h2 className="ab-title">
          Meet Our <span>Team</span>
        </h2>
        <p className="ab-sub">
          Our leadership team brings together expertise and vision, driving
          innovation and ensuring the highest standards of service.
        </p>

        <div className="team-grid">
          {team.map((img, index) => (
            <div className="team-card" key={index}>
              <div className="team-photo">
                <img src={img} alt="team member" />
              </div>
              <h4>Jenny Wilson</h4>
              <p>Viverra ut potenti</p>
              <div className="team-social">
                <a href="/" aria-label="LinkedIn"><FaLinkedinIn /></a>
                <a href="/" aria-label="Twitter"><FaTwitter /></a>
                <a href="/" aria-label="Email"><FaEnvelope /></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= News ================= */}
      <section className="ab-container news-section">
        <span className="ab-eyebrow">Latest Updates</span>
        <h2 className="ab-title">
          News & <span>Articles</span>
        </h2>
        <p className="ab-sub">
          Learn from leading doctors and specialists through focused, digestible
          video content.
        </p>

        <div
          className="news-buttons"
          ref={newsButtonsRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={stopDrag}
          onMouseUp={stopDrag}
          onMouseMove={handleMouseMove}
        >
          {categories.map((label) => (
            <button
              key={label}
              className={`all-news-buttons ${activeButton === label ? "active" : ""}`}
              onClick={() => setActiveButton(label)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="news-grid">
          {newsData.map((item, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <article className="news-card" key={index}>
                <div className="news-img-wrap">
                  <img src={item.img} alt="news" />
                  <span className="news-tag">{activeButton}</span>
                </div>
                <div className="news-content">
                  <h4>The trend was noticed during a survey by Bumble</h4>
                  <p className={isExpanded ? "expanded" : ""}>
                    {isExpanded ? item.text : item.text.slice(0, 100) + "..."}
                  </p>
                  <span
                    className="read-more"
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                  >
                    {isExpanded ? "Read Less" : "Read More"} <FaArrowRight />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;