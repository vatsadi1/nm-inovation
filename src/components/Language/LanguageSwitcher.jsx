// src/components/Language/LanguageSwitcher.jsx
import React from "react";
import { useTranslation } from "react-i18next";
 

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <div className="lang-switcher">
      <button
        className={`lang-btn ${currentLang === "en" ? "active" : ""}`}
        onClick={() => i18n.changeLanguage("en")}
      >
        EN
      </button>

      <button
        className={`lang-btn ${currentLang === "hi" ? "active" : ""}`}
        onClick={() => i18n.changeLanguage("hi")}
      >
        हिं
      </button>
    </div>
  );
};

export default LanguageSwitcher;
