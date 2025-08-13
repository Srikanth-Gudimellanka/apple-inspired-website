import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="section">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="section-title">Contact</h1>
        <p className="section-subtitle">
          Get in touch with our developer
        </p>

        <div className="grid grid-2">
          <motion.div
            className="card"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'linear-gradient(45deg, #007aff, #0051d5)',
                margin: '0 auto 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <img 
                  src="/Profile_Iron_Man.jpg" 
                  alt="Srikanth Profile" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%'
                  }}
                  onError={(e) => {
                    // Fallback to emoji if image fails to load
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<span style="font-size: 2rem;">👨‍💻</span>';
                  }}
                />
              </div>
              
              <h2 style={{ color: 'white', marginBottom: '0.5rem', fontSize: '2rem' }}>
                Srikanth
              </h2>
              
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.8)', 
                fontSize: '1.1rem',
                marginBottom: '0.5rem'
              }}>
                Programmer Analyst Trainee
              </p>
              
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.6)', 
                fontSize: '1rem',
                marginBottom: '2rem'
              }}>
                Cognizant
              </p>

              <div style={{ textAlign: 'left', maxWidth: '350px', margin: '0 auto', width: '100%' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  marginBottom: '1rem',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px',
                  minHeight: '70px',
                  wordWrap: 'break-word',
                  overflow: 'hidden'
                }}>
                  <span style={{ 
                    marginRight: '1rem', 
                    fontSize: '1.2rem',
                    flexShrink: 0,
                    paddingTop: '2px'
                  }}>📧</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ 
                      color: 'rgba(255, 255, 255, 0.6)', 
                      fontSize: '0.9rem', 
                      margin: '0 0 0.5rem 0',
                      fontWeight: '400'
                    }}>
                      Email
                    </p>
                    <a 
                      href="mailto:srikanthumayknow@gmail.com"
                      style={{ 
                        color: 'white', 
                        textDecoration: 'none',
                        fontWeight: '500',
                        fontSize: '0.95rem',
                        wordBreak: 'break-all',
                        lineHeight: '1.3',
                        display: 'block'
                      }}
                      onMouseOver={(e) => e.target.style.color = '#7877C6'}
                      onMouseOut={(e) => e.target.style.color = 'white'}
                    >
                      srikanthumayknow@gmail.com
                    </a>
                  </div>
                </div>

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  marginBottom: '1rem',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px',
                  minHeight: '70px',
                  wordWrap: 'break-word',
                  overflow: 'hidden'
                }}>
                  <span style={{ 
                    marginRight: '1rem', 
                    fontSize: '1.2rem',
                    flexShrink: 0,
                    paddingTop: '2px'
                  }}>🏢</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ 
                      color: 'rgba(255, 255, 255, 0.6)', 
                      fontSize: '0.9rem', 
                      margin: '0 0 0.5rem 0',
                      fontWeight: '400'
                    }}>
                      Organization
                    </p>
                    <p style={{ 
                      color: 'white', 
                      fontWeight: '500', 
                      margin: 0,
                      fontSize: '0.95rem',
                      wordBreak: 'break-word',
                      lineHeight: '1.3'
                    }}>
                      Cognizant
                    </p>
                  </div>
                </div>

                <div style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '15px',
                  minHeight: '70px',
                  wordWrap: 'break-word',
                  overflow: 'hidden'
                }}>
                  <span style={{ 
                    marginRight: '1rem', 
                    fontSize: '1.2rem',
                    flexShrink: 0,
                    paddingTop: '2px'
                  }}>💼</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ 
                      color: 'rgba(255, 255, 255, 0.6)', 
                      fontSize: '0.9rem', 
                      margin: '0 0 0.5rem 0',
                      fontWeight: '400'
                    }}>
                      Role
                    </p>
                    <p style={{ 
                      color: 'white', 
                      fontWeight: '500', 
                      margin: 0,
                      fontSize: '0.95rem',
                      wordBreak: 'break-word',
                      lineHeight: '1.3'
                    }}>
                      Programmer Analyst Trainee
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="card"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 style={{ color: 'white', marginBottom: '2rem', textAlign: 'center' }}>
              About This Project
            </h3>
            
            <div style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: '1.6' }}>
              <p style={{ marginBottom: '1.5rem' }}>
                This Apple-inspired website showcases modern web development practices with:
              </p>
              
              <ul style={{ marginBottom: '2rem', paddingLeft: '1.5rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>⚛️ React.js for dynamic user interfaces</li>
                <li style={{ marginBottom: '0.5rem' }}>🎨 Glass morphism design with gradient backgrounds</li>
                <li style={{ marginBottom: '0.5rem' }}>🔗 URL shortening service integration</li>
                <li style={{ marginBottom: '0.5rem' }}>🌤️ Real-time weather data</li>
                <li style={{ marginBottom: '0.5rem' }}>🎬 Movie database with search functionality</li>
                <li style={{ marginBottom: '0.5rem' }}>📱 Responsive design for all devices</li>
              </ul>

              <div style={{
                padding: '1.5rem',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <p style={{ 
                  color: 'white', 
                  fontWeight: '600', 
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  Technologies Used
                </p>
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: '0.5rem',
                  justifyContent: 'center'
                }}>
                  {['React.js', 'Node.js', 'CSS3', 'JavaScript', 'APIs', 'Framer Motion'].map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: 'rgba(0, 122, 255, 0.2)',
                        color: 'white',
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        border: '1px solid rgba(0, 122, 255, 0.3)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
