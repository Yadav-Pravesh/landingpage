import React, { useState } from "react";
import "../styles/ContactUs.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaPlus,
  FaPaperPlane,
  FaUser,
  FaRegCommentDots,
  FaCheckCircle,
  FaDirections,
} from "react-icons/fa";
import mapImg from "../assets/Basemap.png";
import helpImg from "../assets/audio.svg";

const quickCards = [
  {
    icon: <FaPhoneAlt />,
    title: "Call Us",
    value: "+91 9528525252",
    note: "Mon - Sat, 9am to 7pm",
    href: "tel:+919528525252",
  },
  {
    icon: <FaEnvelope />,
    title: "Email Us",
    value: "rpvjsi42@gmail.com",
    note: "We reply within 24 hours",
    href: "mailto:rpvjsi42@gmail.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Visit Us",
    value: "H-Block, Sector-63, Noida",
    note: "Uttar Pradesh, 201301, India",
    href: "#map",
  },
  {
    icon: <FaClock />,
    title: "Working Hours",
    value: "Mon - Sat",
    note: "9:00 AM - 7:00 PM",
    href: null,
  },
];

const socials = [
  { icon: <FaInstagram />, label: "Instagram" },
  { icon: <FaFacebookF />, label: "Facebook" },
  { icon: <FaLinkedinIn />, label: "LinkedIn" },
  { icon: <FaTwitter />, label: "Twitter" },
];

const faqs = [
  {
    q: "How do I register as a doctor on the portal?",
    a: "Click Sign Up, choose the Doctor option and fill in your professional details. Our team verifies your credentials and activates your account within 24 to 48 hours.",
  },
  {
    q: "Is my data and patient information secure?",
    a: "Yes. All data is encrypted in transit and at rest, and access is restricted by role-based permissions so only authorised people can view patient records.",
  },
  {
    q: "Can I manage my appointments through the portal?",
    a: "Absolutely. You can view, accept, reschedule or cancel appointments, set your availability and get reminders from one dashboard.",
  },
  {
    q: "Can I access the portal on my mobile phone?",
    a: "The portal is fully responsive, so it works smoothly on phones, tablets and desktops without installing anything.",
  },
  {
    q: "How can I collaborate with other doctors or specialists?",
    a: "Use the Medical Board to find specialists, share case details securely and start real-time discussions or second-opinion requests.",
  },
];

const initialForm = { name: "", email: "", phone: "", message: "" };

export default function ContactUs() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email";
    if (form.phone && !/^[0-9+\-\s]{8,15}$/.test(form.phone))
      err.phone = "Enter a valid phone number";
    if (!form.message.trim()) err.message = "Please write a short message";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length) return;

    // TODO: yahan apni API call lagayein
    setSent(true);
    setForm(initialForm);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="cu-page">
      {/* ================= Banner ================= */}
      <section className="cu-banner">
        <span className="cu-orb cu-orb-1" />
        <span className="cu-orb cu-orb-2" />
        <div className="cu-banner-text">
          <div className="cu-breadcrumb">
            Home <b>/</b> <span>Contact Us</span>
          </div>
          <h1>
            Contact <span>Us</span>
          </h1>
          <p>
            Empowering hospitals, physicians, and patients with real-time
            communication and clinical collaboration—because better care starts
            with better connection.
          </p>
        </div>
      </section>

      {/* ================= Quick cards ================= */}
      <section className="cu-quick">
        {quickCards.map((c) => {
          const Tag = c.href ? "a" : "div";
          return (
            <Tag className="cu-quick-card" key={c.title} href={c.href || undefined}>
              <div className="cu-quick-icon">{c.icon}</div>
              <div>
                <h4>{c.title}</h4>
                <b>{c.value}</b>
                <p>{c.note}</p>
              </div>
            </Tag>
          );
        })}
      </section>

      {/* ================= Let's Talk ================= */}
      <section className="cu-container cu-talk-section">
        <span className="cu-eyebrow">Get In Touch</span>
        <h2 className="cu-title">
          Let’s <span>Talk</span>
        </h2>
        <p className="cu-sub">
          Have a question or need support? Send us a message and our team will
          get back to you as soon as possible.
        </p>

        <div className="cu-card-wrapper">
          {/* ---------- Help card ---------- */}
          <div className="cu-help-card">
            <span className="cu-help-glow" />

            <div className="cu-help-header">
              <div>
                <h3 className="cu-help-title">Get Help</h3>
                <p className="cu-help-text">
                  Our support team is here to help you with appointments,
                  hospital partnerships and any technical questions.
                </p>
              </div>
              <img src={helpImg} alt="Get Help" className="cu-help-img" />
            </div>

            <a href="mailto:rpvjsi42@gmail.com" className="cu-help-button">
              <FaEnvelope /> Email Now
            </a>

            <div className="cu-contact-info">
              <div className="cu-info-row">
                <span className="cu-info-icon"><FaPhoneAlt /></span>
                <div>
                  <small>Phone Number</small>
                  <p>+91 9528525252</p>
                </div>
              </div>
              <div className="cu-info-row">
                <span className="cu-info-icon"><FaEnvelope /></span>
                <div>
                  <small>Email ID</small>
                  <p>rpvjsi42@gmail.com</p>
                </div>
              </div>
              <div className="cu-info-row">
                <span className="cu-info-icon"><FaMapMarkerAlt /></span>
                <div>
                  <small>Address</small>
                  <p>H-Block, Sector-63, Noida, Uttar Pradesh, 201301 India</p>
                </div>
              </div>
            </div>

            <div className="cu-social-icons">
              <p className="cu-follow-title">Follow Us</p>
              <div className="cu-icons">
                {socials.map((s) => (
                  <a href="/" key={s.label} aria-label={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ---------- Form card ---------- */}
          <div className="cu-form-card">
            <h3 className="cu-form-title">Get in Touch</h3>
            <p className="cu-form-sub">
              Fill in the form and we’ll reach out shortly.
            </p>

            {sent && (
              <div className="cu-success">
                <FaCheckCircle /> Thank you! Your message has been sent.
              </div>
            )}

            <form className="cu-form" onSubmit={handleSubmit} noValidate>
              <div className={`cu-field ${errors.name ? "has-error" : ""}`}>
                <FaUser />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && <small>{errors.name}</small>}
              </div>

              <div className="cu-form-two">
                <div className={`cu-field ${errors.email ? "has-error" : ""}`}>
                  <FaEnvelope />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <small>{errors.email}</small>}
                </div>

                <div className={`cu-field ${errors.phone ? "has-error" : ""}`}>
                  <FaPhoneAlt />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone No"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <small>{errors.phone}</small>}
                </div>
              </div>

              <div
                className={`cu-field cu-field-area ${
                  errors.message ? "has-error" : ""
                }`}
              >
                <FaRegCommentDots />
                <textarea
                  name="message"
                  placeholder="Brief Bio / Your Message"
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && <small>{errors.message}</small>}
              </div>

              <button type="submit" className="cu-submit-button">
                Send Message <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= Map ================= */}
      <section className="cu-container" id="map">
        <div className="cu-map-container">
          <img src={mapImg} alt="Map Location" className="cu-map-img" />
          <div className="cu-map-pin">
            <div className="cu-map-pin-icon">
              <FaMapMarkerAlt />
            </div>
            <div>
              <b>Bizaario Care</b>
              <p>H-Block, Sector-63, Noida</p>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sector+63+Noida"
              target="_blank"
              rel="noreferrer"
              className="cu-map-btn"
            >
              <FaDirections /> Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="cu-container faq-section">
        <span className="cu-eyebrow">FAQs</span>
        <h2 className="cu-title">
          Frequently <span>Asked Questions</span>
        </h2>
        <p className="cu-sub">
          Quick answers to common questions about using the Doctor Portal for
          appointments, patients, records and collaboration.
        </p>

        <div className="faq-list">
          {faqs.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={f.q}>
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span>{f.q}</span>
                  <span className="faq-icon">
                    <FaPlus />
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}