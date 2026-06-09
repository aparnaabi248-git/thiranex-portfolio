import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare, Phone } from 'lucide-react';
import { api } from '../utils/api';

const Linkedin = ({ size = 20, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact({ addToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      addToast('Please fill out all required fields.', 'error');
      return;
    }

    setLoading(true);
    try {
      await api.sendContactMessage(formData);
      addToast('Message sent successfully! I will reply soon.', 'success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (err) {
      addToast(err.message || 'Failed to send message. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="container">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-grid">
        <div className="contact-info">
          <div>
            <h3>Let's start a conversation.</h3>
            <p className="contact-info-subtitle">
              Have a question, feedback, or a project proposal? Send a message and let's coordinate!
            </p>
          </div>

          <div className="contact-details-list">
            <div className="contact-detail-card">
              <div className="contact-detail-icon">
                <Mail size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>Email Me</h4>
                <p><a href="mailto:achaiyarajaparna@gmail.com">achaiyarajaparna@gmail.com</a></p>
              </div>
            </div>

            <div className="contact-detail-card">
              <div className="contact-detail-icon">
                <Phone size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>Phone Call</h4>
                <p><a href="tel:9789395057">9789395057</a></p>
              </div>
            </div>

            <div className="contact-detail-card">
              <div className="contact-detail-icon">
                <MapPin size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>Location</h4>
                <p>Coimbatore, India</p>
              </div>
            </div>

            <div className="contact-detail-card">
              <div className="contact-detail-icon">
                <Linkedin size={20} />
              </div>
              <div className="contact-detail-content">
                <h4>LinkedIn Profile</h4>
                <p><a href="https://www.linkedin.com/in/aparna-a-b80879358-linkedin" target="_blank" rel="noreferrer">in/aparna-a-b80879358-linkedin</a></p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel contact-form-panel">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-input"
                placeholder="Project Inquiry / Hello"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">Message Details *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Write your message details here..."
                required
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn-gradient" 
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={loading}
            >
              {loading ? 'Sending Message...' : 'Send Message'} <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
