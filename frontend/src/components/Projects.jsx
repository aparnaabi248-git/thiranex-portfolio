import React, { useState } from 'react';
import { ExternalLink, GitBranch, X, Info } from 'lucide-react';

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Frontend', 'Backend', 'Fullstack'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  return (
    <section id="projects" className="container">
      <h2 className="section-title">Featured Works</h2>

      {/* Filter Tabs */}
      <div className="projects-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Projects */}
      <div className="projects-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div 
              key={project._id || project.title} 
              className="glass-card project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-image-box">
                <img 
                  src={project.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'} 
                  alt={project.title} 
                  className="project-img" 
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60';
                  }}
                />
              </div>
              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>

                <div className="project-links" onClick={(e) => e.stopPropagation()}>
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="project-link-item">
                      <GitBranch size={16} /> Code
                    </a>
                  )}
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link-item">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                  <span className="project-link-item" style={{ marginLeft: 'auto', color: 'var(--accent-cyan)' }}>
                    <Info size={16} /> Details
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
            No projects found in this category.
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="glass-panel modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>
              <X size={20} />
            </button>
            
            <div className="modal-image-box">
              <img 
                src={selectedProject.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'} 
                alt={selectedProject.title} 
                className="modal-image"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60';
                }}
              />
            </div>

            <div className="modal-info-box">
              <span className="modal-category">{selectedProject.category}</span>
              <h2>{selectedProject.title}</h2>
              
              <div className="modal-tags">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="project-tag">{tag}</span>
                ))}
              </div>

              <div className="modal-long-desc">
                {selectedProject.longDescription || selectedProject.description}
              </div>

              <div className="modal-actions">
                {selectedProject.githubLink && (
                  <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer" className="btn-gradient">
                    <GitBranch size={18} /> View Repository
                  </a>
                )}
                {selectedProject.liveLink && (
                  <a href={selectedProject.liveLink} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <ExternalLink size={18} /> Live Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
