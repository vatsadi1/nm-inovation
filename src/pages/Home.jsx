import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import Hero from "../components/home/Hero";
import ServicesOverview from "../components/home/ServicesOverview";
import TrustIndicators from "../components/home/TrustIndicators";
import Testimonials from "../components/home/Testimonials";
import CTAButton from "../components/common/CTAButton";
import SectionTitle from "../components/common/SectionTitle";

import {
  WHATSAPP_AUTOMATION_EXAMPLES,
  FAQS,
  CONTACT_INFO,
} from "../data/content";

/* =========================
   FAQ SECTION
========================= */
const FAQSection = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = React.useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section section-alt">
      <div className="container">
        <SectionTitle
          title={t("faq.title")}
          subtitle={t("faq.subtitle")}
        />

        <div className="faq-container">
          {FAQS.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                {t(faq.question)}
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>

              <div
                className={`faq-answer ${
                  openIndex === index ? "" : "hidden"
                }`}
              >
                {t(faq.answer)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* =========================
   WHATSAPP AUTOMATION
========================= */
const WhatsAppAutomationSection = () => {
  const { t } = useTranslation();

  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          title={t("automation.title")}
          subtitle={t("automation.subtitle")}
        />

        <div className="grid grid-2">
          {WHATSAPP_AUTOMATION_EXAMPLES.map((example, index) => (
            <div key={index} className="automation-example">
              <h4>📱 {t(example.business)}</h4>

              <p className="automation-scenario">
                <strong>{t("automation.customer")}:</strong>{" "}
                {t(example.scenario)}
              </p>

              <div className="automation-response">
                <strong>{t("automation.autoReply")}:</strong>{" "}
                {t(example.automation)}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <p style={{ marginBottom: "1rem", color: "var(--text-light)" }}>
            {t("automation.footerText")}
          </p>

          <Link to="/services">
            <CTAButton
              text={t("automation.learnMore")}
              type="primary"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

/* =========================
   CTA SECTION
========================= */
const CTASection = () => {
  const { t } = useTranslation();

  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    t("cta.whatsappMessage")
  )}`;

  return (
    <section
      className="section"
      style={{
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
      }}
    >
      <div className="container text-center">
        <h2 style={{ color: "white", fontSize: "2.4rem" }}>
          {t("cta.title")}
        </h2>

        <p
          style={{
            fontSize: "1.15rem",
            margin: "1.5rem auto",
            maxWidth: "720px",
            color: "rgba(255,255,255,0.92)",
          }}
        >
          {t("cta.subtitle")}
        </p>

        <div className="hero-cta">
          <CTAButton
            text={t("cta.whatsapp")}
            type="whatsapp"
            size="large"
            icon="💬"
            href={whatsappLink}
          />

          <CTAButton
            text={t("cta.call")}
            type="secondary"
            size="large"
            icon="📞"
            href={`tel:${CONTACT_INFO.phone}`}
          />
        </div>
      </div>
    </section>
  );
};

/* =========================
   HOME PAGE
========================= */
const Home = () => {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <ServicesOverview />
      <WhatsAppAutomationSection />
      <Testimonials />
      <FAQSection />
      <CTASection />
    </>
  );
};

export default Home;
