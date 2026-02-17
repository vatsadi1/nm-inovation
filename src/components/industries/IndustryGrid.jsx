// src/components/industries/IndustryGrid.jsx
import React from 'react';
import { INDUSTRIES } from '../../data/content';

const IndustryGrid = () => {
  return (
    <div className="grid grid-3">
      {INDUSTRIES.map(industry => (
        <div key={industry.id} className="card industry-card">
          <div className="card-icon">{industry.icon}</div>
          <h3>{industry.name}</h3>
          <p>{industry.description}</p>
          <p className="industry-examples">
            Examples: {industry.examples}
          </p>
        </div>
      ))}
    </div>
  );
};

export default IndustryGrid;
