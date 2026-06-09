import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { api } from './utils/api';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Fetch initial content
  const loadData = async () => {
    try {
      const projData = await api.getProjects();
      setProjects(projData);
    } catch (err) {
      console.error('Failed to load projects:', err.message);
    }

    try {
      const skillData = await api.getSkills();
      setSkills(skillData);
    } catch (err) {
      console.error('Failed to load skills:', err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Toast notifications manager
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="app-wrapper">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <Hero setActiveTab={setActiveTab} />
      <About />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Contact addToast={addToast} />

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Aparna A. Built with React, Express & MongoDB. All rights reserved.</p>
        </div>
      </footer>

      {/* Alert Toasts Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className={`toast ${toast.type}`}
            onClick={() => removeToast(toast.id)}
            style={{ cursor: 'pointer' }}
          >
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
