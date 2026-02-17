// src/pages/HowItWorks.jsx
import React from "react";
import { useTranslation } from "react-i18next";

import SectionTitle from "../components/common/SectionTitle";
import ProcessSteps from "../components/howItWorks/ProcessSteps";
import CTAButton from "../components/common/CTAButton";
import { CONTACT_INFO } from "../data/content";

const HowItWorks = () => {
  const { t } = useTranslation();

  const whatsappMessage = t("how.whatsappMessage");
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {/* ================= HOW IT WORKS ================= */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title={t("how.title")}
            subtitle={t("how.subtitle")}
          />

          <ProcessSteps />

          <div className="text-center mt-4">
            <CTAButton
              text={t("how.startNow")}
              type="primary"
              size="large"
              href={whatsappLink}
            />
          </div>
        </div>
      </section>

      {/* ================= TIMELINE ================= */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title={t("how.timelineTitle")} />

          <div className="grid grid-2">
            <div className="card">
              <h3>{t("how.timeline.day1.title")}</h3>
              <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                <li>✓ {t("how.timeline.day1.p1")}</li>
                <li>✓ {t("how.timeline.day1.p2")}</li>
                <li>✓ {t("how.timeline.day1.p3")}</li>
                <li>✓ {t("how.timeline.day1.p4")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("how.timeline.day2.title")}</h3>
              <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                <li>✓ {t("how.timeline.day2.p1")}</li>
                <li>✓ {t("how.timeline.day2.p2")}</li>
                <li>✓ {t("how.timeline.day2.p3")}</li>
                <li>✓ {t("how.timeline.day2.p4")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("how.timeline.day3.title")}</h3>
              <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                <li>✓ {t("how.timeline.day3.p1")}</li>
                <li>✓ {t("how.timeline.day3.p2")}</li>
                <li>✓ {t("how.timeline.day3.p3")}</li>
                <li>✓ {t("how.timeline.day3.p4")}</li>
              </ul>
            </div>

            <div className="card">
              <h3>{t("how.timeline.day4.title")}</h3>
              <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                <li>✓ {t("how.timeline.day4.p1")}</li>
                <li>✓ {t("how.timeline.day4.p2")}</li>
                <li>✓ {t("how.timeline.day4.p3")}</li>
                <li>✓ {t("how.timeline.day4.p4")}</li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-4">
            <p style={{ fontSize: "1.125rem", color: "var(--text-light)" }}>
              <strong>{t("how.totalTime.label")}:</strong>{" "}
              {t("how.totalTime.value")}
            </p>
          </div>
        </div>
      </section>

      {/* ================= INCLUDED ================= */}
      <section className="section">
        <div className="container">
          <SectionTitle title={t("how.includedTitle")} />

          <div className="grid grid-3">
            <div className="card text-center">
              <div className="card-icon">🌐</div>
              <h3>{t("how.included.domain.title")}</h3>
              <p>{t("how.included.domain.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">☁️</div>
              <h3>{t("how.included.hosting.title")}</h3>
              <p>{t("how.included.hosting.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">📧</div>
              <h3>{t("how.included.email.title")}</h3>
              <p>{t("how.included.email.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">🔍</div>
              <h3>{t("how.included.seo.title")}</h3>
              <p>{t("how.included.seo.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">📱</div>
              <h3>{t("how.included.whatsapp.title")}</h3>
              <p>{t("how.included.whatsapp.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">🛠️</div>
              <h3>{t("how.included.support.title")}</h3>
              <p>{t("how.included.support.desc")}</p>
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
            {t("how.final.title")}
          </h2>

          <p
            style={{
              fontSize: "1.25rem",
              marginBottom: "2rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            {t("how.final.subtitle")}
          </p>

          <CTAButton
            text={t("how.final.whatsapp")}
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

export default HowItWorks;
