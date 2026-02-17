// src/components/common/WhatsAppFloat.jsx
import React from 'react';
import { CONTACT_INFO } from '../../data/content';

const WhatsAppFloat = () => {
  const whatsappMessage = "नमस्ते! मुझे आपकी services के बारे में जानना है।";
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a 
      href={whatsappLink}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp पर संपर्क करें"
    >
      💬
    </a>
  );
};

export default WhatsAppFloat;
