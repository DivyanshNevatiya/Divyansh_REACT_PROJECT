import React from 'react';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  const experiences = [
    {
      role: 'Senior Frontend Developer',
      company: 'Tech Corp',
      period: '2026 - Present',
      description: 'Lead the frontend team in developing responsive web applications using React and TypeScript. Improved performance by 40%.'
    },
    {
      role: 'Web Developer',
      company: 'Digital Agency',
      period: '2025 - 2026',
      description: 'Built and maintained multiple client websites. Collaborated closely with designers to implement pixel-perfect UI components.'
    },
    {
      role: 'Junior Developer',
      company: 'Startup Inc',
      period: '2024 - 2025',
      description: 'Assisted in the development of the main product dashboard. Learned modern web development practices and agile methodologies.'
    }
  ];

  return (
    <section id="experience" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="section-title">Experience Track</h2>

        <div style={{
          position: 'relative',
          maxWidth: '900px',
          margin: '0 auto',
          paddingLeft: '2rem'
        }}>
          {/* Minimalist Vertical line */}
          <div style={{
            position: 'absolute',
            left: 0,
            top: '10px',
            bottom: '10px',
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, var(--border-color) 10%, var(--border-color) 90%, transparent)',
            zIndex: 0
          }}></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'relative',
                marginBottom: '4rem',
                zIndex: 1,
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1rem'
              }}
              className="group"
            >
              {/* Glowing Indicator Dot */}
              <div style={{
                position: 'absolute',
                left: '-2rem',
                top: '12px',
                width: '11px',
                height: '11px',
                borderRadius: '50%',
                background: 'var(--bg-dark)',
                border: '2px solid var(--border-color)',
                transform: 'translateX(-50%)',
                transition: 'all 0.3s ease',
              }}
                className="timeline-dot"
              ></div>

              <div>
                <span style={{
                  display: 'inline-block',
                  color: 'var(--accent-color)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem'
                }}>
                  {exp.period}
                </span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>
                  {exp.role}
                </h3>
                <h4 style={{ fontSize: '1.125rem', color: 'var(--text-muted)', fontWeight: 400, marginBottom: '1.25rem' }}>
                  {exp.company}
                </h4>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.05rem', maxWidth: '700px' }}>
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <style>{`
        .group:hover .timeline-dot {
          background: var(--accent-color) !important;
          border-color: var(--accent-color) !important;
          box-shadow: 0 0 15px var(--accent-glow);
          transform: translateX(-50%) scale(1.3) !important;
        }
      `}</style>
    </section>
  );
};

export default Experience;
