import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";
import logo from "../assets/Bizzario.png";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/hospital-partners", label: "Hospital Partners" },
  { to: "/medical-board", label: "Medical Board" },
  { to: "/news-articles", label: "News & Articles" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // add shadow + shrink once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* Left Logo */}
      <div className="nav-left">
        <NavLink to="/" onClick={closeMenu}>
          <img src={logo} alt="Bizaario Care Logo" className="logo" />
        </NavLink>
      </div>

      {/* Links + right section (one dropdown panel on mobile) */}
      <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <ul className="nav-links">
          {LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} onClick={closeMenu}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <select className="language-select" aria-label="Language">
            <option>English India</option>
            <option>English US</option>
          </select>
          <button className="btn-login">Login</button>
          <button className="btn-signup">Sign Up</button>
        </div>
      </div>

      {/* Hamburger (mobile) */}
      <button
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}