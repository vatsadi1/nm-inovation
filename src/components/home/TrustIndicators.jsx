// src/components/home/TrustIndicators.jsx
import React from 'react';
import { TRUST_INDICATORS } from '../../data/content';

const TrustIndicators = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="trust-grid">
          {TRUST_INDICATORS.map((item, index) => (
            <div key={index} className="trust-item">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;
