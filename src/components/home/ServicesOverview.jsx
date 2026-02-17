// src/components/home/ServicesOverview.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../../data/content';
import SectionTitle from '../common/SectionTitle';
import CTAButton from '../common/CTAButton';

const ServicesOverview = () => {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle 
          title="हमारी Services"
          subtitle="आपके business को grow करने के लिए complete digital solutions"
        />
        
        <div className="grid grid-4">
          {SERVICES.map(service => (
            <div key={service.id} className="card service-card">
              <div className="card-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-price">{service.price}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/services">
            <CTAButton text="सभी Services देखें" type="primary" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
