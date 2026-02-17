// src/components/services/ServicesGrid.jsx
import React from 'react';
import ServiceCard from './ServiceCard';
import { SERVICES } from '../../data/content';

const ServicesGrid = () => {
  return (
    <div className="grid grid-2">
      {SERVICES.map(service => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};

export default ServicesGrid;
