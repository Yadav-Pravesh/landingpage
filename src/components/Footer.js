import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter, // use FaXTwitter from "react-icons/fa6" if you want the new X logo
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaTelegramPlane,
} from "react-icons/fa";
import { MdEmail, MdLanguage, MdPhone } from "react-icons/md";
import logo from "../assets/Bizzario.png"; // Replace with your logo

// Put your real profile links in `href`
const SOCIALS = [
  { name: "Facebook", icon: FaFacebookF, href: "#", className: "is-facebook" },
  { name: "Instagram", icon: FaInstagram, href: "#", className: "is-instagram" },
  { name: "Twitter", icon: FaTwitter, href: "#", className: "is-twitter" },
  { name: "LinkedIn", icon: FaLinkedinIn, href: "#", className: "is-linkedin" },
  { name: "YouTube", icon: FaYoutube, href: "#", className: "is-youtube" },
  { name: "WhatsApp", icon: FaWhatsapp, href: "#", className: "is-whatsapp" },
  { name: "Telegram", icon: FaTelegramPlane, href: "#", className: "is-telegram" },
];

const CONTACTS = [
  {
    label: "Phone Number",
    value: "+91 5252525252",
    href: "tel:+915252525252",
    icon: MdPhone,
    tone: "indigo",
  },
  {
    label: "Email ID",
    value: "rjvjs42@gmail.com",
    href: "mailto:rjvjs42@gmail.com",
    icon: MdEmail,
    tone: "orange",
  },
  {
    label: "Website",
    value: "www.papayapalette.com",
    href: "https://www.papayapalette.com",
    icon: MdLanguage,
    tone: "teal",
  },
];

const COMPANY_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "FAQs" },
  { label: "Contact Us", to: "/contact" },
];
const USE_CASE_LINKS = ["Privacy Policy", "Terms of Use", "Legal"];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-container">
      <div className="footer-top">
        {/* Brand + socials */}
        <div className="footer-left">
          <span className="footer-logo-tile">
            <img src={logo} alt="Bizaario Care" className="footer-logo" />
          </span>
          <p className="footer-about">
            High level experience in web design and development knowledge,
            producing quality work.
          </p>

          <h4 className="footer-heading">Follow us</h4>
          <ul className="social-icons">
            {SOCIALS.map(({ name, icon: Icon, href, className }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className={`social-link ${className}`}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-middle">
          <h4 className="footer-heading">Get in touch</h4>
          <ul className="footer-contact-list">
            {CONTACTS.map(({ label, value, href, icon: Icon, tone }) => (
              <li key={label}>
                <a href={href} className="footer-contact">
                  <span className={`footer-contact-icon tone-${tone}`}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="footer-contact-text">
                    <span className="footer-contact-label">{label}</span>
                    <span className="footer-contact-value">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company Links */}
        <nav className="footer-links" aria-label="Company">
          <h4 className="footer-heading">Company</h4>
          <ul>
            {COMPANY_LINKS.map((item) => (
              <li key={item}>
                {item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}
              </li>
            ))}
          </ul>
        </nav>

        {/* Use Cases Links */}
        <nav className="footer-links" aria-label="Use cases">
          <h4 className="footer-heading">Use Cases</h4>
          <ul>
            {USE_CASE_LINKS.map((item) => (
              <li key={item}>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>©{year} BIZAARIO CONNECT. All Rights Reserved.</p>
        <button
          type="button"
          className="footer-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
