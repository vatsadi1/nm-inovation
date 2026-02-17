import React from "react";
import SectionTitle from "../components/common/SectionTitle";
import ServicesGrid from "../components/services/ServicesGrid";
import { CONTACT_INFO } from "../data/content";
import CTAButton from "../components/common/CTAButton";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();

  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    t("services.whatsappMessage")
  )}`;

  return (
    <>
      {/* HERO SECTION */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title={t("services.hero.title")}
            subtitle={t("services.hero.subtitle")}
          />

          <ServicesGrid />

          <div className="text-center mt-4">
            <p
              style={{
                margin: "2rem 0 1rem",
                color: "var(--text-light)",
                fontSize: "1.125rem",
              }}
            >
              {t("services.note")}
            </p>

            <CTAButton
              text={t("services.cta.custom")}
              type="primary"
              size="large"
              href={whatsappLink}
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title={t("services.why.title")} />

          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon">💰</div>
              <h3>{t("services.why.cards.pricing.title")}</h3>
              <p>{t("services.why.cards.pricing.desc")}</p>
            </div>

            <div className="card">
              <div className="card-icon">⚡</div>
              <h3>{t("services.why.cards.delivery.title")}</h3>
              <p>{t("services.why.cards.delivery.desc")}</p>
            </div>

            <div className="card">
              <div className="card-icon">🤝</div>
              <h3>{t("services.why.cards.support.title")}</h3>
              <p>{t("services.why.cards.support.desc")}</p>
            </div>

            <div className="card">
              <div className="card-icon">📱</div>
              <h3>{t("services.why.cards.mobile.title")}</h3>
              <p>{t("services.why.cards.mobile.desc")}</p>
            </div>

            <div className="card">
              <div className="card-icon">🔒</div>
              <h3>{t("services.why.cards.security.title")}</h3>
              <p>{t("services.why.cards.security.desc")}</p>
            </div>

            <div className="card">
              <div className="card-icon">🎯</div>
              <h3>{t("services.why.cards.results.title")}</h3>
              <p>{t("services.why.cards.results.desc")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
