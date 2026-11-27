import React, { useState } from "react";
import "../styles/StarDoctors.css";
import doctorImg from "../assets/dr.dominic.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  FaMapMarkerAlt,
  FaStethoscope,
  FaStar,
  FaArrowRight,
  FaCalendarCheck,
  FaRegCommentDots,
  FaCheckCircle,
} from "react-icons/fa";

const tabs = [
  { key: "medical", label: "Medical Board" },
  { key: "partners", label: "Partner Hospitals" },
];

const categories = [
  "Cardiology",
  "Orthopedics",
  "Pediatrics",
  "Neurology",
  "Obstetrics & Gynecology",
  "Otorhinolaryngology",
  "Plastic & Reconstructive",
];

const doctors = Array(6).fill({
  name: "Dr. Dominic Stonehart",
  role: "Cardiologist",
  experience: "15+ Years Experience",
  rating: "4.9",
  hospital: "Fortis Hospital, Mumbai",
  specialties: [
    "Interventional Cardiology",
    "Heart Failure Management",
    "Preventive Cardiology",
  ],
});

const StarDoctors = () => {
  const [activeTab, setActiveTab] = useState("medical");
  const [activeCategory, setActiveCategory] = useState("Cardiology");

  const sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3.5,
    slidesToScroll: 1,
    arrows: false,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 2.5 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1.15 } },
    ],
  };

  return (
    <section className="stardoctors-page">
      {/* Heading */}
      <div className="stardoctors-head">
        <span className="stardoctors-eyebrow">Our Experts</span>
        <h2 className="stardoctors-title">
          Meet Our <span>Star Doctors</span>
        </h2>
        <p className="stardoctors-subtitle">
          Trusted specialists from India's leading hospitals, ready to guide
          you at every step.
        </p>
      </div>

      {/* Tabs */}
      <div className="stardoctors-tab-buttons">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`stardoctors-tab-btn ${
              activeTab === tab.key ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Categories */}
      <div className="stardoctors-categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`stardoctors-category-btn ${
              activeCategory === cat ? "active" : ""
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="stardoctors-slider">
        <Slider {...sliderSettings}>
          {doctors.map((doc, index) => (
            <div key={index}>
              <div className="stardoctors-doctor-card">
                {/* Image */}
                <div className="stardoctors-img-wrap">
                  <img
                    src={doctorImg}
                    alt={doc.name}
                    className="stardoctors-doctor-img"
                  />
                  <span className="stardoctors-rating">
                    <FaStar /> {doc.rating}
                  </span>
                  <span className="stardoctors-available">
                    <i /> Available Today
                  </span>
                </div>

                {/* Info */}
                <div className="stardoctors-doctor-info">
                  <div className="stardoctors-top-row">
                    <div>
                      <h3 className="stardoctors-doctor-name">
                        {doc.name}
                        <FaCheckCircle className="stardoctors-verified" />
                      </h3>
                      <p className="stardoctors-doctor-exp">
                        {doc.role} <b>•</b> {doc.experience}
                      </p>
                    </div>
                  </div>

                  <p className="stardoctors-doctor-hospital">
                    <FaMapMarkerAlt className="stardoctors-icon" />
                    {doc.hospital}
                  </p>

                  <div className="stardoctors-specializes">
                    <p className="stardoctors-special-label">
                      <FaStethoscope className="stardoctors-icon" />
                      Specializes in
                    </p>
                    <div className="stardoctors-chips">
                      {doc.specialties.map((s) => (
                        <span key={s} className="stardoctors-chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="stardoctors-buttons">
                    <button className="stardoctors-btn orange">
                      <FaCalendarCheck /> Book Appointment
                    </button>
                    <button className="stardoctors-btn outline">
                      <FaRegCommentDots /> Send Query
                    </button>
                  </div>

                  <a href="/" className="stardoctors-view-profile">
                    View Profile <FaArrowRight />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default StarDoctors;