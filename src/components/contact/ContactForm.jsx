// src/components/contact/ContactForm.jsx
import React, { useState } from 'react';
import CTAButton from '../common/CTAButton';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessType: '',
    message: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'कृपया अपना नाम भरें';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'कृपया अपना phone number भरें';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = 'कृपया valid 10-digit phone number भरें';
    }

    if (!formData.businessType) {
      newErrors.businessType = 'कृपया business type select करें';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create WhatsApp message
    const message = `
नमस्ते! मैं NM Innovation की website से संपर्क कर रहा/रही हूं।

नाम: ${formData.name}
Phone: ${formData.phone}
Business Type: ${formData.businessType}
${formData.message ? `Message: ${formData.message}` : ''}
    `.trim();

    const whatsappLink = `https://wa.me/8709854462?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');

    // Reset form
    setFormData({
      name: '',
      phone: '',
      businessType: '',
      message: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="form-group">
        <label htmlFor="name">आपका नाम *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="अपना नाम भरें"
        />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone Number *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="10-digit mobile number"
        />
        {errors.phone && <div className="form-error">{errors.phone}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="businessType">Business Type *</label>
        <select
          id="businessType"
          name="businessType"
          value={formData.businessType}
          onChange={handleChange}
        >
          <option value="">Select करें</option>
          <option value="Retail Shop">Retail Shop (दुकान)</option>
          <option value="Restaurant">Restaurant / Cafe</option>
          <option value="School/Coaching">School / Coaching Center</option>
          <option value="Clinic">Clinic / Hospital</option>
          <option value="Salon/Gym">Salon / Gym / Fitness</option>
          <option value="Services">Home Services (Plumber, Electrician etc.)</option>
          <option value="Professional">Professional Services (CA, Lawyer etc.)</option>
          <option value="Other">Other</option>
        </select>
        {errors.businessType && <div className="form-error">{errors.businessType}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="message">Message (Optional)</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="आप क्या service चाहते हैं? (Optional)"
        />
      </div>

      <CTAButton 
        text="WhatsApp पर भेजें"
        type="whatsapp"
        icon="💬"
      />
    </form>
  );
};

export default ContactForm;
