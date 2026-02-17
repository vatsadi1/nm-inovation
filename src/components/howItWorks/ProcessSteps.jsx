// src/components/howItWorks/ProcessSteps.jsx
import React from 'react';
import { PROCESS_STEPS } from '../../data/content';

const ProcessSteps = () => {
  return (
    <div className="process-steps">
      {PROCESS_STEPS.map(step => (
        <div key={step.step} className="process-step">
          <div className="step-number">{step.step}</div>
          <div className="step-content">
            <h3>
              <span style={{ fontSize: '2rem', marginRight: '0.5rem' }}>{step.icon}</span>
              {step.title}
            </h3>
            <p>{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProcessSteps;
