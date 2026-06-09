import React, { useState } from 'react';
import * as Icons from 'lucide-react';

export default function Skills({ skills }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

  // Filter skills based on category
  const filteredSkills = activeCategory === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  // Dynamic Lucide icon lookup helper
  const getIcon = (iconName) => {
    // Map custom string to Lucide component if matching
    const LucideIcon = Icons[iconName] || Icons.Code2;
    return <LucideIcon size={18} />;
  };

  return (
    <section id="skills" className="container">
      <h2 className="section-title">My Toolkit</h2>
      
      {/* Category Tabs */}
      <div className="skills-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`skills-tab-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Progress Bar Grid */}
      <div className="skills-grid">
        {filteredSkills.length > 0 ? (
          filteredSkills.map((skill) => (
            <div key={skill._id || skill.name} className="glass-card skill-card">
              <div className="skill-header">
                <div className="skill-title-wrapper">
                  <div className="skill-icon-box">
                    {getIcon(skill.icon)}
                  </div>
                  <span className="skill-name">{skill.name}</span>
                </div>
                <span className="skill-level-value">{skill.level}%</span>
              </div>
              <div className="skill-progress-bg">
                <div 
                  className="skill-progress-bar" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>
            No skills available in this category.
          </div>
        )}
      </div>
    </section>
  );
}
