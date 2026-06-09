import React, { useState } from 'react';
import { User, Cpu, Award, BookOpen, Clock, Briefcase, GraduationCap, FileText, CheckCircle } from 'lucide-react';
import profileImg from '../assets/profile.jpeg';

export default function About() {
  const [activeTab, setActiveTab] = useState('education');

  const highlights = [
    {
      icon: <Briefcase size={24} />,
      title: 'Experience',
      value: 'Prodigy Infotech Intern'
    },
    {
      icon: <GraduationCap size={24} />,
      title: 'Education',
      value: 'B.E. CSE Student'
    },
    {
      icon: <Cpu size={24} />,
      title: 'Projects',
      value: '4 Core Completed'
    },
    {
      icon: <Clock size={24} />,
      title: 'Availability',
      value: 'Full-Time / Internship'
    }
  ];

  const certificates = [
    { title: 'Full Stack AI with Ollama (Llama, Deepseek, Mistral, Qwq)', issuer: 'Udemy' },
    { title: 'C for Beginners', issuer: 'Great Learning' },
    { title: 'Introduction to Digital Marketing', issuer: 'Great Learning' },
    { title: 'Career Essentials in Data Analysis', issuer: 'Microsoft & LinkedIn' },
    { title: 'Cybersecurity Analyst Job Simulation', issuer: 'Tata' },
    { title: 'GenAI Powered Data Analytics Job Simulation', issuer: 'Tata' }
  ];

  return (
    <section id="about" className="container">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-grid">
        <div className="about-visual">
          <div className="about-glow"></div>
          <div className="about-card">
            <img src={profileImg} alt="Aparna A" className="avatar-image" />
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Aparna A</h3>
            <p style={{ color: 'var(--accent-cyan)', fontWeight: '600', fontSize: '0.95rem', marginBottom: '1rem' }}>
              Computer Science & Engineering Student
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Based in Coimbatore, India • Open to opportunities
            </p>
          </div>
        </div>

        <div className="about-details">
          <h3>Architecting clean, efficient code structures.</h3>
          <p>
            I am a passionate Computer Science Engineering student specializing in full-stack web development. With a strong foundation in programming languages and modern frontend/backend tools, I enjoy building applications that solve real-world problems.
          </p>
          <p>
            My approach centers on writing clean, reusable code, designing responsive user interfaces, and exploring emerging technological domains like artificial intelligence, security analyst environments, and touch-free web extensions.
          </p>
          
          <div className="about-info-cards">
            {highlights.map((item, idx) => (
              <div key={idx} className="glass-card info-item">
                <div style={{ color: 'var(--accent-cyan)', marginBottom: '0.75rem' }}>
                  {item.icon}
                </div>
                <h4>{item.title}</h4>
                <p style={{ color: '#ffffff', fontWeight: '600' }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs Sub-Section for Resume Details */}
      <div className="resume-tabs-container">
        <div className="skills-tabs">
          <button
            className={`skills-tab-btn ${activeTab === 'education' ? 'active' : ''}`}
            onClick={() => setActiveTab('education')}
          >
            Education & Internships
          </button>
          <button
            className={`skills-tab-btn ${activeTab === 'certificates' ? 'active' : ''}`}
            onClick={() => setActiveTab('certificates')}
          >
            Certifications
          </button>
          <button
            className={`skills-tab-btn ${activeTab === 'publications' ? 'active' : ''}`}
            onClick={() => setActiveTab('publications')}
          >
            Publications
          </button>
        </div>

        <div className="resume-tabs-content">
          {activeTab === 'education' && (
            <div className="timeline-list">
              <div className="glass-card timeline-card">
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <Briefcase size={20} style={{ color: 'var(--accent-cyan)' }} />
                  <h4>Software Development Intern</h4>
                </div>
                <div className="timeline-org">Prodigy Infotech</div>
                <div className="timeline-date">May 1, 2026 - June 1, 2026</div>
                <p>Completed various web-focused software development tasks, building real-world experience in building scalable user interfaces and working with modern libraries.</p>
              </div>

              <div className="glass-card timeline-card">
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <GraduationCap size={20} style={{ color: 'var(--accent-cyan)' }} />
                  <h4>B.E. Computer Science Engineering</h4>
                </div>
                <div className="timeline-org">Anna University / College Affiliate</div>
                <div className="timeline-date">2024 - 2028 (Currently Studying)</div>
                <p>Focusing on computer science fundamentals including algorithms, data structures, database management systems, and core object-oriented programming methodologies.</p>
              </div>
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="certifications-grid">
              {certificates.map((cert, idx) => (
                <div key={idx} className="glass-card cert-card">
                  <div className="cert-icon-wrapper">
                    <CheckCircle size={20} />
                  </div>
                  <div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-issuer">Issued by {cert.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'publications' && (
            <div className="glass-card publication-card">
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                <FileText size={22} style={{ color: 'var(--accent-purple)' }} />
                <h4 className="pub-title">Event Management System & Touch Free Extension</h4>
              </div>
              <div className="pub-journal">Published in Journal of Technology</div>
              <p>
                An academic publication introducing the integration, system architecture, and human-computer interface design of an Event Management System alongside a custom webcam-based Touch-Free web gesture navigation browser extension.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
