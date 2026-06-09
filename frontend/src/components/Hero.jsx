import React, { useState, useEffect } from 'react';
import { ArrowRight, Download } from 'lucide-react';

export default function Hero({ setActiveTab }) {
  const roles = [
    'Computer Science Student',
    'Full-Stack Developer',
    'AI & Tech Enthusiast'
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        setTypingSpeed(100);

        if (displayText === currentFullText) {
          // Pause before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        setTypingSpeed(50);

        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleActionClick = (target) => {
    setActiveTab(target);
    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-subtitle">Welcome to my Digital Space</p>
        <h1 className="hero-title">
          Hi, I am <span className="gradient-text glow-text">Aparna A</span>
        </h1>
        <div className="hero-typewriter">
          <span>{displayText}</span>
          <span className="hero-cursor"></span>
        </div>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          I architect, build, and deploy reliable, full-stack web applications. Explore my works and see what we can create together.
        </p>
        <div className="hero-actions">
          <button className="btn-gradient" onClick={() => handleActionClick('projects')}>
            View Projects <ArrowRight size={18} />
          </button>
          <button className="btn-secondary" onClick={() => handleActionClick('contact')}>
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
}
