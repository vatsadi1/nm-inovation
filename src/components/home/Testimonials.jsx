// src/components/home/Testimonials.jsx
import React from 'react';
import { TESTIMONIALS } from '../../data/content';
import SectionTitle from '../common/SectionTitle';

const Testimonials = () => {
  return (
    <section className="section section-alt">
      <div className="container">
        <SectionTitle 
          title="हमारे Clients क्या कहते हैं"
          subtitle="Real businesses, real results"
        />
        
        <div className="grid grid-2">
          {TESTIMONIALS.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <p className="testimonial-business">{testimonial.business}</p>
                </div>
              </div>
              <div className="testimonial-rating">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
