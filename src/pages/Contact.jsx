// src/pages/Contact.jsx
import React from "react";
import { useTranslation } from "react-i18next";

import SectionTitle from "../components/common/SectionTitle";
import ContactForm from "../components/contact/ContactForm";
import CTAButton from "../components/common/CTAButton";
import { CONTACT_INFO } from "../data/content";

const Contact = () => {
  const { t } = useTranslation();

  const whatsappMessage = t("contact.whatsappMessage");
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {/* ================= CONTACT OPTIONS ================= */}
      <section className="section">
        <div className="container">
          <SectionTitle
            title={t("contact.title")}
            subtitle={t("contact.subtitle")}
          />

          <div className="grid grid-2" style={{ marginBottom: "3rem" }}>
            {/* WhatsApp Card */}
            <div className="card">
              <div className="card-icon">💬</div>
              <h3>{t("contact.whatsappTitle")}</h3>
              <p style={{ marginBottom: "1.5rem" }}>
                {t("contact.whatsappDesc")}
              </p>

              <CTAButton
                text={t("contact.whatsappBtn")}
                type="whatsapp"
                href={whatsappLink}
              />
            </div>

            {/* Call Card */}
            <div className="card">
              <div className="card-icon">📞</div>
              <h3>{t("contact.callTitle")}</h3>
              <p style={{ marginBottom: "1.5rem" }}>
                {t("contact.callDesc")}
              </p>

              <CTAButton
                text={CONTACT_INFO.phone}
                type="call"
                href={`tel:${CONTACT_INFO.phone}`}
              />
            </div>
          </div>

          <SectionTitle
            title={t("contact.formTitle")}
            subtitle={t("contact.formSubtitle")}
          />

          <ContactForm />
        </div>
      </section>

      {/* ================= OFFICE INFO ================= */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title={t("contact.officeTitle")} />

          <div className="grid grid-2">
            <div className="card">
              <h3>📍 {t("contact.addressTitle")}</h3>
              <p style={{ fontSize: "1.125rem", marginBottom: "1rem" }}>
                {CONTACT_INFO.address}
              </p>
              <p style={{ color: "var(--text-light)" }}>
                {t("contact.addressDesc")}
              </p>
            </div>

            <div className="card">
              <h3>⏰ {t("contact.hoursTitle")}</h3>
              <p style={{ fontSize: "1.125rem", marginBottom: "0.5rem" }}>
                <strong>{t("contact.weekdays")}:</strong>{" "}
                {t("contact.weekdayTime")}
              </p>
              <p style={{ fontSize: "1.125rem", marginBottom: "1rem" }}>
                <strong>{t("contact.sunday")}:</strong>{" "}
                {t("contact.sundayTime")}
              </p>
              <p style={{ color: "var(--text-light)" }}>
                {t("contact.supportNote")}
              </p>
            </div>

            <div className="card">
              <h3>✉️ {t("contact.emailTitle")}</h3>
              <p style={{ fontSize: "1.125rem", marginBottom: "1rem" }}>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  style={{ color: "var(--primary-color)" }}
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p style={{ color: "var(--text-light)" }}>
                {t("contact.emailDesc")}
              </p>
            </div>

            <div className="card">
              <h3>🌐 {t("contact.serviceAreaTitle")}</h3>
              <p style={{ fontSize: "1.125rem", marginBottom: "1rem" }}>
                <strong>{t("contact.serviceAreaMain")}</strong>
              </p>
              <p style={{ color: "var(--text-light)" }}>
                {t("contact.serviceAreaDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="section">
        <div className="container">
          <SectionTitle title={t("contact.mapTitle")} />

          <div
            style={{
              width: "100%",
              height: "450px",
              background: "var(--bg-light)",
              borderRadius: "12px",
              overflow: "hidden",
            }}
          >
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d7100.914662826367!2d84.06552125!3d27.1418975!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjfCsDA4JzM4LjYiTiA4NMKwMDMnNTkuNiJF!5e0!3m2!1sen!2sin!4v1770957504166!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="text-center mt-4">
            <p style={{ color: "var(--text-light)" }}>
              {t("contact.meetingNote")}
            </p>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle title={t("contact.faqTitle")} />

          <div className="grid grid-2">
            <div className="card">
              <h4>{t("contact.faq.q1")}</h4>
              <p>{t("contact.faq.a1")}</p>
            </div>

            <div className="card">
              <h4>{t("contact.faq.q2")}</h4>
              <p>{t("contact.faq.a2")}</p>
            </div>

            <div className="card">
              <h4>{t("contact.faq.q3")}</h4>
              <p>{t("contact.faq.a3")}</p>
            </div>

            <div className="card">
              <h4>{t("contact.faq.q4")}</h4>
              <p>{t("contact.faq.a4")}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
