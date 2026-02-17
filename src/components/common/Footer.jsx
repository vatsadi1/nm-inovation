// src/components/common/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { CONTACT_INFO } from "../../data/content";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* BRAND */}
          <div className="footer-section">
            <h3>NM Innovation</h3>
            <p>{t("footer.about")}</p>

            <p style={{ marginTop: "1rem" }}>
              <strong>📍 {CONTACT_INFO.address}</strong>
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-section">
            <h3>{t("footer.quickLinks")}</h3>
            <Link to="/services">{t("footer.links.services")}</Link>
            <Link to="/pricing">{t("footer.links.pricing")}</Link>
            <Link to="/how-it-works">{t("footer.links.howItWorks")}</Link>
            <Link to="/industries">{t("footer.links.industries")}</Link>
            <Link to="/contact">{t("footer.links.contact")}</Link>
          </div>

          {/* SERVICES */}
          <div className="footer-section">
            <h3>{t("footer.services.title")}</h3>
            <p>{t("footer.services.website")}</p>
            <p>{t("footer.services.app")}</p>
            <p>{t("footer.services.marketing")}</p>
            <p>{t("footer.services.whatsapp")}</p>
            <p>{t("footer.services.automation")}</p>
          </div>

          {/* CONTACT */}
          <div className="footer-section">
            <h3>{t("footer.contact.title")}</h3>
            <p>📱 {CONTACT_INFO.phone}</p>
            <p>✉️ {CONTACT_INFO.email}</p>

            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#25D366", fontWeight: "bold" }}
            >
              💬 {t("footer.contact.whatsapp")}
            </a>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} NM Innovation.{" "}
            {t("footer.rights")}
          </p>

          <p style={{ marginTop: "0.5rem" }}>
            {t("footer.madeWith")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
