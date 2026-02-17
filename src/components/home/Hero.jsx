import React from "react";
import CTAButton from "../common/CTAButton";
import { CONTACT_INFO } from "../../data/content";
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();

  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    t("hero.whatsappMessage")
  )}`;

  return (
    <section className="hero">
      <div className="container">
        <h1>{t("hero.title")}</h1>

        <p>{t("hero.subtitle")}</p>

        <div className="hero-cta">
          <CTAButton
            text={t("hero.whatsapp")}
            type="whatsapp"
            size="large"
            icon="💬"
            href={whatsappLink}
          />

          <CTAButton
            text={t("hero.call")}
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

export default Hero;
