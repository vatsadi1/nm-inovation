// src/components/common/CTAButton.jsx
import React from 'react';

const CTAButton = ({ 
  text, 
  type = 'primary', 
  size = 'normal', 
  icon, 
  onClick, 
  href, 
  className = '' 
}) => {
  const buttonClass = `btn btn-${type} ${size === 'large' ? 'btn-large' : ''} ${className}`;
  
  const content = (
    <>
      {icon && <span>{icon}</span>}
      {text}
    </>
  );

  if (href) {
    return (
      <a href={href} className={buttonClass} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonClass}>
      {content}
    </button>
  );
};

export default CTAButton;
