import React from "react";
import SectionTitle from "../components/common/SectionTitle";
import PricingCards from "../components/pricing/PricingCards";
import CTAButton from "../components/common/CTAButton";
import { CONTACT_INFO } from "../data/content";
import { useTranslation } from "react-i18next";

const Pricing = () => {
  const { t } = useTranslation();

  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    t("pricing.whatsappMessage")
  )}`;

  return (
    <>
      {/* HERO */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title={t("pricing.hero.title")}
            subtitle={t("pricing.hero.subtitle")}
          />

          <PricingCards />

          <div className="text-center mt-4">
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--text-light)",
                marginBottom: "1rem",
              }}
            >
              💡 <strong>{t("pricing.note.title")}:</strong>{" "}
              {t("pricing.note.text1")}
            </p>

            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-light)",
                marginBottom: "2rem",
              }}
            >
              {t("pricing.note.text2")}
            </p>

            <CTAButton
              text={t("pricing.cta.customQuote")}
              type="primary"
              size="large"
              href={whatsappLink}
            />
          </div>
        </div>
      </section>

      {/* PAYMENT OPTIONS */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title={t("pricing.payment.title")} />

          <div className="grid grid-3">
            <div className="card text-center">
              <div className="card-icon">💳</div>
              <h3>{t("pricing.payment.upi.title")}</h3>
              <p>{t("pricing.payment.upi.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">🏦</div>
              <h3>{t("pricing.payment.bank.title")}</h3>
              <p>{t("pricing.payment.bank.desc")}</p>
            </div>

            <div className="card text-center">
              <div className="card-icon">💰</div>
              <h3>{t("pricing.payment.emi.title")}</h3>
              <p>{t("pricing.payment.emi.desc")}</p>
            </div>
          </div>

          <div className="text-center mt-4">
            <p style={{ fontSize: "1rem", color: "var(--text-light)" }}>
              <strong>{t("pricing.payment.schedule")}</strong>
            </p>
          </div>
        </div>
      </section>

      {/* MAINTENANCE */}
      <section className="section">
        <div className="container">
          <SectionTitle title={t("pricing.maintenance.title")} />

          <div className="card" style={{ maxWidth: "800px", margin: "0 auto" }}>
            <h3 style={{ marginBottom: "1.5rem" }}>
              {t("pricing.maintenance.question")}
            </h3>

            <div style={{ marginBottom: "1.5rem" }}>
              <h4>{t("pricing.maintenance.domain.title")}</h4>
              <p>{t("pricing.maintenance.domain.price")}</p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <h4>{t("pricing.maintenance.hosting.title")}</h4>
              <p>{t("pricing.maintenance.hosting.price")}</p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <h4>{t("pricing.maintenance.support.title")}</h4>
              <p>{t("pricing.maintenance.support.price")}</p>
            </div>

            <div
              style={{
                borderTop: "2px solid var(--border-color)",
                paddingTop: "1rem",
                marginTop: "1.5rem",
              }}
            >
              <h4>{t("pricing.maintenance.total.title")}</h4>
              <p
                style={{
                  fontSize: "1.25rem",
                  color: "var(--primary-color)",
                  fontWeight: "bold",
                }}
              >
                {t("pricing.maintenance.total.price")}
              </p>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--text-light)",
                  marginTop: "0.5rem",
                }}
              >
                {t("pricing.maintenance.total.note")}
              </p>
            </div>
          </div>

          <div className="text-center mt-4">
            <p style={{ color: "var(--text-light)" }}>
              {t("pricing.note.text2")}
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
        }}
      >
        <div className="container text-center">
          <h2 style={{ color: "white", marginBottom: "1rem" }}>
            {t("pricing.final.title")}
          </h2>

          <p
            style={{
              fontSize: "1.25rem",
              marginBottom: "2rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            {t("pricing.final.subtitle")}
          </p>

          <CTAButton
            text={t("pricing.final.whatsapp")}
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

export default Pricing;
