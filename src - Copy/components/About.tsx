import React from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Mail, Code } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="section-title">About Me</h2>
        
        <div className="bento-grid">
          {/* Main Bio Card */}
          <div className="bento-item" style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#fff' }}>Hello!! I'm Divyansh.</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              I’m Divyansh Nevatiya, a passionate web developer currently studying at R.C. Patel Institute of Technology, Shirpur. I enjoy building modern, responsive, and user-friendly web applications.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              I specialize in React and have a strong foundation in HTML, along with experience using tools like Git, VS Code, and Figma. I focus on creating clean, efficient, and visually appealing interfaces.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', lineHeight: 1.8 }}>
              I’m always eager to learn new technologies and improve my skills, with the goal of growing as a Frontend Developer and contributing to real-world projects.
            </p>
          </div>

          {/* Quick Info Cards */}
          <div style={{ gridColumn: 'span 4', display: 'grid', gap: '1.5rem', gridTemplateRows: 'repeat(4, 1fr)' }}>
            <div className="bento-item" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: 'var(--accent-color)' }}>
                <User size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Name</p>
                <p style={{ fontWeight: 600, color: '#fff' }}>Divyansh Nevatiya</p>
              </div>
            </div>
            
            <div className="bento-item" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: 'var(--accent-color)' }}>
                <Code size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Role</p>
                <p style={{ fontWeight: 600, color: '#fff' }}>Frontend Developer</p>
              </div>
            </div>

            <div className="bento-item" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: 'var(--accent-color)' }}>
                <MapPin size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Location</p>
                <p style={{ fontWeight: 600, color: '#fff' }}>Sendhwa, MP</p>
              </div>
            </div>

            <div className="bento-item" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', color: 'var(--accent-color)' }}>
                <Mail size={24} />
              </div>
              <div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Email</p>
                <p style={{ fontWeight: 600, color: '#fff', fontSize: '0.9rem' }}>nevatiyadivyansh@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
