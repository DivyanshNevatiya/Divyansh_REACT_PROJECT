import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate form submission
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="section-title">Let's Collaborate</h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '5rem',
          alignItems: 'start'
        }}>
          <div>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '-0.02em', color: '#fff' }}>
              Have an idea? <br/> <span style={{ color: 'var(--accent-color)' }}>Let's build it together.</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.125rem', lineHeight: 1.8 }}>
              Feel free to reach out for collaborations, opportunities, or just to say hi. I'm currently open to new frontend development roles and exciting freelance projects.
            </p>
            
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                  width: '48px', height: '48px',
                  background: 'rgba(239, 68, 68, 0.05)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  color: 'var(--accent-color)',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Mail size={22} />
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Email</p>
                  <p style={{ fontWeight: 500, fontSize: '1.125rem', color: '#fff' }}>nevatiyadivyansh@gmail.com</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                  width: '48px', height: '48px',
                  background: 'rgba(239, 68, 68, 0.05)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  color: 'var(--accent-color)',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Phone size={22} />
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Phone</p>
                  <p style={{ fontWeight: 500, fontSize: '1.125rem', color: '#fff' }}>+91 9407414074</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                  width: '48px', height: '48px',
                  background: 'rgba(239, 68, 68, 0.05)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  color: 'var(--accent-color)',
                  borderRadius: '12px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>Location</p>
                  <p style={{ fontWeight: 500, fontSize: '1.125rem', color: '#fff' }}>Sendhwa, Madhya Pradesh</p>
                </div>
              </div>
            </div>
          </div>
          
          <form className="bento-item" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '3rem' }}>
            <h4 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#fff' }}>Send a Message</h4>
            
            <div className="form-group">
              <input type="text" id="name" className="form-input" required />
              <label htmlFor="name" className="form-label">Your Name</label>
            </div>
            
            <div className="form-group">
              <input type="email" id="email" className="form-input" required />
              <label htmlFor="email" className="form-label">Email Address</label>
            </div>
            
            <div className="form-group" style={{ marginBottom: '2.5rem' }}>
              <textarea id="message" className="form-input" rows={4} style={{ resize: 'none' }} required></textarea>
              <label htmlFor="message" className="form-label">Message</label>
            </div>
            
            <button 
              type="submit" 
              className="btn-primary" 
              disabled={formStatus !== 'idle'}
              style={{ justifyContent: 'center', opacity: formStatus === 'submitting' ? 0.7 : 1, width: '100%', padding: '16px' }}
            >
              {formStatus === 'idle' ? (
                <>Send Message <Send size={18} /></>
              ) : formStatus === 'submitting' ? (
                'Sending...'
              ) : (
                'Message Sent Successfully!'
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
