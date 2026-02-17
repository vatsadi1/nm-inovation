// src/pages/Industries.jsx
import React from "react";
import { useTranslation } from "react-i18next";

import SectionTitle from "../components/common/SectionTitle";
import IndustryGrid from "../components/industries/IndustryGrid";
import CTAButton from "../components/common/CTAButton";
import { CONTACT_INFO } from "../data/content";

const Industries = () => {
  const { t } = useTranslation();

  const whatsappMessage = t("industries.whatsappMessage");
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {/* ================= INTRO ================= */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title={t("industries.title")}
            subtitle={t("industries.subtitle")}
          />

          <IndustryGrid />

          <div className="text-center mt-4">
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--text-light)",
                marginBottom: "1.5rem",
              }}
            >
              {t("industries.note")}
            </p>

            <CTAButton
              text={t("industries.ctaPrimary")}
              type="primary"
              size="large"
              href={whatsappLink}
            />
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title={t("industries.featuresTitle")} />

          <div className="grid grid-2">
            <div className="card">
              <h3>{t("industries.features.retail.title")}</h3>
              <ul>
                <li>{t("industries.features.retail.f1")}</li>
                <li>{t("industries.features.retail.f2")}</li>
                <li>{t("industries.features.retail.f3")}</li>
                <li>{t("industries.features.retail.f4")}</li>
                <li>{t("industries.features.retail.f5")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("industries.features.school.title")}</h3>
              <ul>
                <li>{t("industries.features.school.f1")}</li>
                <li>{t("industries.features.school.f2")}</li>
                <li>{t("industries.features.school.f3")}</li>
                <li>{t("industries.features.school.f4")}</li>
                <li>{t("industries.features.school.f5")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("industries.features.restaurant.title")}</h3>
              <ul>
                <li>{t("industries.features.restaurant.f1")}</li>
                <li>{t("industries.features.restaurant.f2")}</li>
                <li>{t("industries.features.restaurant.f3")}</li>
                <li>{t("industries.features.restaurant.f4")}</li>
                <li>{t("industries.features.restaurant.f5")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("industries.features.clinic.title")}</h3>
              <ul>
                <li>{t("industries.features.clinic.f1")}</li>
                <li>{t("industries.features.clinic.f2")}</li>
                <li>{t("industries.features.clinic.f3")}</li>
                <li>{t("industries.features.clinic.f4")}</li>
                <li>{t("industries.features.clinic.f5")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("industries.features.salon.title")}</h3>
              <ul>
                <li>{t("industries.features.salon.f1")}</li>
                <li>{t("industries.features.salon.f2")}</li>
                <li>{t("industries.features.salon.f3")}</li>
                <li>{t("industries.features.salon.f4")}</li>
                <li>{t("industries.features.salon.f5")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("industries.features.professional.title")}</h3>
              <ul>
                <li>{t("industries.features.professional.f1")}</li>
                <li>{t("industries.features.professional.f2")}</li>
                <li>{t("industries.features.professional.f3")}</li>
                <li>{t("industries.features.professional.f4")}</li>
                <li>{t("industries.features.professional.f5")}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SUCCESS STORIES ================= */}
      <section className="section">
        <div className="container">
          <SectionTitle title={t("industries.successTitle")} />

          <div className="grid grid-2">
            <div className="card">
              <h4>{t("industries.success.s1.title")}</h4>
              <p style={{ marginBottom: "1rem", color: "var(--text-light)" }}>
                {t("industries.success.s1.quote")}
              </p>
              <p>
                <strong>{t("industries.solution")}:</strong>{" "}
                {t("industries.success.s1.solution")}
              </p>
            </div>

            <div className="card">
              <h4>{t("industries.success.s2.title")}</h4>
              <p style={{ marginBottom: "1rem", color: "var(--text-light)" }}>
                {t("industries.success.s2.quote")}
              </p>
              <p>
                <strong>{t("industries.solution")}:</strong>{" "}
                {t("industries.success.s2.solution")}
              </p>
            </div>

            <div className="card">
              <h4>{t("industries.success.s3.title")}</h4>
              <p style={{ marginBottom: "1rem", color: "var(--text-light)" }}>
                {t("industries.success.s3.quote")}
              </p>
              <p>
                <strong>{t("industries.solution")}:</strong>{" "}
                {t("industries.success.s3.solution")}
              </p>
            </div>

            <div className="card">
              <h4>{t("industries.success.s4.title")}</h4>
              <p style={{ marginBottom: "1rem", color: "var(--text-light)" }}>
                {t("industries.success.s4.quote")}
              </p>
              <p>
                <strong>{t("industries.solution")}:</strong>{" "}
                {t("industries.success.s4.solution")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section
        className="section"
        style={{
          background:
            "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          color: "white",
        }}
      >
        <div className="container text-center">
          <h2 style={{ color: "white", marginBottom: "1rem" }}>
            {t("industries.final.title")}
          </h2>

          <p
            style={{
              fontSize: "1.25rem",
              marginBottom: "2rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            {t("industries.final.subtitle")}
          </p>

          <CTAButton
            text={t("industries.final.whatsapp")}
            type="whatsapp"
            size="large"
            icon="💬"
            href={whatsappLink}
          />
        </div>
      </section>
    </>
  );
};

export default Industries;
