import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Buddget Buddy',
      description: 'A full-featured expense tracker application with expense logging and real-time balance tracking.',
      tech: ['React', 'TypeScript', 'Node.js', 'Stripe'],
      github: '#',
      live: '#',
      image: '/budget-buddy.jpg'
    },
    {
      title: 'Task Management App',
      description: 'A beautiful Kanban-style task manager with drag-and-drop functionality and dark mode.',
      tech: ['React', 'Framer Motion', 'Tailwind CSS'],
      github: '#',
      live: '#',
      image: '/task-manager.jpg'
    },
    {
      title: 'AI Dashboard',
      description: 'An analytics dashboard that visualizes data using AI predictions and interactive charts.',
      tech: ['Next.js', 'Recharts', 'OpenAI API'],
      github: '#',
      live: '#',
      image: '/ai-dashboard.jpg'
    }
  ];

  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="section-title">Selected Works</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2.5rem'
        }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="project-card"
              style={{
                position: 'relative',
                height: '400px',
                borderRadius: '24px',
                overflow: 'hidden',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)'
              }}
            >
              {/* Decorative Background */}
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'linear-gradient(to bottom right, rgba(20,20,20,0), rgba(0,0,0,0.8))',
                zIndex: 1
              }}></div>
              
              {/* Project Image or Placeholder */}
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title}
                  style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    zIndex: 0
                  }}
                />
              ) : (
                <div style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '150%', height: '150%',
                  background: 'radial-gradient(circle at center, rgba(239, 68, 68, 0.05) 0%, transparent 60%)',
                  zIndex: 0
                }}></div>
              )}

              <div className="project-content" style={{
                position: 'absolute',
                bottom: 0, left: 0, right: 0,
                padding: '2rem',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                justifyContent: 'flex-end',
                transition: 'transform 0.4s ease'
              }}>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>
                  {project.title}
                </h3>
                
                <div className="project-details" style={{
                  height: 0,
                  opacity: 0,
                  overflow: 'hidden',
                  transition: 'all 0.4s ease'
                }}>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                    {project.description}
                  </p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {project.tech.map(tech => (
                      <span key={tech} style={{
                        padding: '6px 12px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: 'var(--accent-color)',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <a href={project.github} className="project-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.875rem', fontWeight: 500 }}>
                      <FaGithub size={18} /> Source Code
                    </a>
                    <a href={project.live} className="project-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '0.875rem', fontWeight: 500 }}>
                      <ExternalLink size={18} /> Live Preview
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <style>{`
        .project-card:hover {
          border-color: rgba(239, 68, 68, 0.3) !important;
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.8), 0 0 30px -10px var(--accent-glow) !important;
        }
        .project-card:hover .project-content {
          transform: translateY(0);
          background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.8) 70%, transparent 100%);
        }
        .project-card:hover .project-details {
          height: auto;
          opacity: 1;
          margin-top: 1rem;
        }
        .project-link {
          transition: color 0.3s ease;
        }
        .project-link:hover {
          color: var(--accent-color) !important;
        }
      `}</style>
    </section>
  );
};

export default Projects;
