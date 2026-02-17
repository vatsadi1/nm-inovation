// src/components/pricing/PricingCards.jsx
import React from 'react';
import { PRICING_PLANS, CONTACT_INFO } from '../../data/content';
import CTAButton from '../common/CTAButton';

const PricingCards = () => {
  return (
    <div className="grid grid-3">
      {PRICING_PLANS.map(plan => {
        const whatsappMessage = `नमस्ते! मुझे ${plan.name} plan के बारे में जानना है।`;
        const whatsappLink = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;

        return (
          <div key={plan.id} className={`card pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && <div className="popular-badge">Most Popular</div>}
            
            <h3>{plan.name}</h3>
            <div className="pricing-price">
              {plan.price}
              <div className="pricing-period">{plan.period}</div>
            </div>
            
            <ul className="pricing-features">
              {plan.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>

            <p className="pricing-ideal">
              <strong>Ideal for:</strong> {plan.ideal}
            </p>
            
            <CTAButton 
              text="इसे Choose करें"
              type={plan.popular ? 'primary' : 'outline'}
              href={whatsappLink}
            />
          </div>
        );
      })}
    </div>
  );
};

export default PricingCards;
