// src/components/services/ServiceCard.jsx
import React from 'react';
import CTAButton from '../common/CTAButton';
import { CONTACT_INFO } from '../../data/content';

const ServiceCard = ({ service }) => {
  const whatsappMessage = `नमस्ते! मुझे ${service.title} के बारे में जानना है।`;
  const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="card service-card">
      <div className="card-icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      
      <ul>
        {service.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <div className="service-price">{service.price}</div>
      
      <CTAButton 
        text="Details पूछें"
        type="primary"
        href={whatsappLink}
      />
    </div>
  );
};

export default ServiceCard;
