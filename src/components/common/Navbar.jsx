// src/components/common/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import "./Navbar.css";
import LanguageSwitcher from "../Language/LanguageSwitcher";

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          {/* LOGO */}
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <img
              src="/A1-removebg-preview.png"
              alt="NM Innovation Logo"
              className="logo-image"
            />
          </Link>

          {/* MOBILE TOGGLE */}
          <button className="navbar-toggle" onClick={toggleMenu}>
            {isOpen ? "✕" : "☰"}
          </button>

          {/* MENU */}
          <ul className={`navbar-menu ${isOpen ? "active" : ""}`}>
            <li>
              <Link to="/" className="navbar-link" onClick={closeMenu}>
                {t("nav.home")}
              </Link>
            </li>

            <li>
              <Link to="/services" className="navbar-link" onClick={closeMenu}>
                {t("nav.services")}
              </Link>
            </li>

            <li>
              <Link to="/how-it-works" className="navbar-link" onClick={closeMenu}>
                {t("nav.how")}
              </Link>
            </li>

            <li>
              <Link to="/pricing" className="navbar-link" onClick={closeMenu}>
                {t("nav.pricing")}
              </Link>
            </li>

            <li>
              <Link to="/industries" className="navbar-link" onClick={closeMenu}>
                {t("nav.industries")}
              </Link>
            </li>

            <li>
              <Link to="/contact" className="navbar-link" onClick={closeMenu}>
                {t("nav.contact")}
              </Link>
            </li>

            {/* LANGUAGE SWITCHER */}
            <li className="lang-switch">
              <LanguageSwitcher />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
