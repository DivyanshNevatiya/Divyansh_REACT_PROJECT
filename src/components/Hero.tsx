import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px',
      position: 'relative',
    }}>
      {/* Background glowing orb */}
      <div style={{
        position: 'absolute',
        top: '30%',
        right: '10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
        zIndex: -1,
        filter: 'blur(80px)',
        opacity: 0.4
      }}></div>

      <div className="section-container" style={{ width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center'
        }}>
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span style={{
                padding: '6px 14px',
                borderRadius: '8px',
                border: '1px solid rgba(239, 68, 68, 0.2)',
                background: 'rgba(239, 68, 68, 0.05)',
                fontSize: '0.875rem',
                color: 'var(--accent-color)',
                fontWeight: 600,
                marginBottom: '2rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-color)' }}></span>
                Available for new opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: 'clamp(3.5rem, 8vw, 6rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                marginBottom: '1.5rem'
              }}
            >
              Building <br />
              <span style={{ color: 'var(--text-muted)' }}>Digital</span> <br />
              <span style={{ color: 'var(--accent-color)' }}>Experiences.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontSize: '1.25rem',
                color: 'var(--text-muted)',
                maxWidth: '500px',
                marginBottom: '3rem',
                lineHeight: 1.8
              }}
            >
              I'm a Frontend Developer specializing in React and modern web technologies. 
              I build fast, responsive, and engaging applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <a href="#projects" className="btn-primary">
                View My Work <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-secondary">
                Download CV <Download size={18} />
              </a>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              height: '500px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Abstract visual for the hero section */}
            <div style={{
              width: '100%',
              height: '100%',
              border: '1px solid var(--border-color)',
              borderRadius: '32px',
              background: 'linear-gradient(135deg, rgba(20,20,20,0.8), rgba(5,5,5,0.9))',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                width: '150%',
                height: '150%',
                background: 'conic-gradient(from 90deg at 50% 50%, transparent 0%, rgba(239, 68, 68, 0.1) 50%, transparent 100%)',
                animation: 'spin 10s linear infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                inset: '2px',
                background: 'var(--bg-dark)',
                borderRadius: '30px',
                zIndex: 1
              }}></div>
              
              <div style={{ zIndex: 2, width: '100%', height: '100%', padding: '2px' }}>
                <img 
                  src="/profile.jpg" 
                  alt="Divyansh" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '28px'
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
