import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer style={{ 
      position: 'relative',
      background: 'linear-gradient(180deg, #64267E 0%, #6B2D86 100%)',
      color: 'rgba(255,255,255,0.9)',
      fontFamily: "'Ek Mukta', 'Segoe UI', system-ui, sans-serif",
      marginTop: '48px',
      overflow: 'hidden'
    }}>
      
      {/* ═══════════ WAVE TOP DESIGN ═══════════ */}
      <div style={{
        position: 'absolute',
        top: '-48px',
        left: 0,
        width: '100%',
        height: '48px',
        overflow: 'hidden',
        zIndex: 1
      }}>
        <svg 
          viewBox="0 0 1440 80"
          preserveAspectRatio="none" 
          style={{ 
            width: '100%', 
            height: '100%',
            display: 'block'
          }}
        >
          {/* Main Wave */}
          <path 
            d="M0,40 C120,20 240,10 360,30 C480,50 600,60 720,40 C840,20 960,10 1080,30 C1200,50 1320,60 1440,40 L1440,80 L0,80 Z" 
            fill="#64267E"
          />
          {/* Second Wave Layer */}
          <path 
            d="M0,50 C160,30 320,15 480,35 C640,55 800,70 960,50 C1120,30 1280,15 1440,35 L1440,80 L0,80 Z" 
            fill="url(#waveGradient)"
            opacity="0.45"
          />
          {/* Third Wave Layer */}
          <path 
            d="M0,60 C200,45 400,30 600,50 C800,70 1000,80 1200,60 C1320,50 1380,45 1440,50 L1440,80 L0,80 Z" 
            fill="url(#waveGradient2)"
            opacity="0.25"
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#7C3899', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#E11D48', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#74348F', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#6B2D86', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#FDE047', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#64267E', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ═══════════ GLOW EFFECTS ═══════════ */}
      <div style={{
        position: 'absolute',
        top: '-90px',
        right: '-150px',
        width: '360px',
        height: '360px',
        background: 'radial-gradient(circle, rgba(199,182,220,0.14), transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-120px',
        left: '-150px',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(225,29,72,0.14), transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '520px',
        height: '520px',
        background: 'radial-gradient(circle, rgba(124,56,153,0.12), transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      {/* ═══════════ MAIN FOOTER CONTENT ═══════════ */}
      <div className="container position-relative" style={{ zIndex: 2, paddingTop: '24px' }}>
        <div className="row g-4">
          
          {/* ── Column 1: Brand ── */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-3 mb-2">
              <div 
                className="d-flex align-items-center justify-content-center rounded-3"
                style={{
                  width: '46px',
                  height: '46px',
                  background: 'linear-gradient(135deg, rgba(124,56,153,0.45), rgba(225,29,72,0.35))',
                  border: '1px solid rgba(199,182,220,0.35)',
                  fontSize: '1.45rem',
                  boxShadow: '0 0 30px rgba(199,182,220,0.12)'
                }}
              >
                <i className="fas fa-graduation-cap" style={{ color: '#FDE047' }}></i>
              </div>
              <div>
                <h4 className="text-white fw-800 mb-0" style={{ 
                  letterSpacing: '0.5px',
                  background: 'linear-gradient(135deg, #FFFFFF, #DED7EC)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Zenith Academy
                </h4>
                <span style={{ color: '#FDE047', fontSize: '0.75rem', fontWeight: 600 }}>
                  <i className="fas fa-quote-left me-1"></i>
                  Success Has No End Point
                </span>
              </div>
            </div>
            
            <p style={{
              fontSize: '0.86rem',
              lineHeight: 1.55,
              color: '#DED7EC',
              maxWidth: '380px'
            }}>
              Empowering students with quality education, professional computer training, 
              and career consultancy services for a successful future.
            </p>
            
            <div className="d-flex gap-2 mt-2 flex-wrap">
              {[
                { icon: 'fa-facebook-f', color: '#1877F2' },
                { icon: 'fa-twitter', color: '#1DA1F2' },
                { icon: 'fa-instagram', color: '#E11D48' },
                { icon: 'fa-linkedin-in', color: '#0A66C2' },
                { icon: 'fa-youtube', color: '#E11D48' },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="d-flex align-items-center justify-content-center rounded-circle text-decoration-none"
                  style={{
                    width: '34px',
                    height: '34px',
                    fontSize: '0.82rem',
                    background: 'rgba(255,255,255,0.08)',
                    color: '#DED7EC',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    border: '1px solid rgba(199,182,220,0.25)',
                    transform: 'translateY(0)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = social.color;
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.transform = 'translateY(-5px) scale(1.05)';
                    e.currentTarget.style.boxShadow = `0 8px 25px ${social.color}60`;
                    e.currentTarget.style.borderColor = social.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.color = '#DED7EC';
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = 'rgba(199,182,220,0.25)';
                  }}
                >
                  <i className={`fab ${social.icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Quick Links ── */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-700 mb-3" style={{
              fontSize: '0.9rem',
              letterSpacing: '0.5px',
              borderBottom: '2px solid rgba(199,182,220,0.3)',
              paddingBottom: '7px'
            }}>
              <i className="fas fa-link me-2" style={{ color: '#FDE047' }}></i>
              Quick Links
            </h6>
            <ul className="list-unstyled" style={{ fontSize: '0.84rem' }}>
              {['Home', 'About Us', 'Courses', 'Coaching', 'Gallery', 'Contact'].map((link) => (
                <li key={link} className="mb-1">
                  <a
                    href="#"
                    className="d-flex align-items-center gap-2"
                    style={{
                      color: '#DED7EC',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      padding: '2px 0'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#FDE047';
                      e.currentTarget.style.transform = 'translateX(8px)';
                      e.currentTarget.style.paddingLeft = '8px';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#DED7EC';
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    <i className="fas fa-chevron-right" style={{ fontSize: '0.55rem', color: '#C7B6DC', opacity: 0.85 }}></i>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Services ── */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-700 mb-3" style={{
              fontSize: '0.9rem',
              letterSpacing: '0.5px',
              borderBottom: '2px solid rgba(225,29,72,0.45)',
              paddingBottom: '7px'
            }}>
              <i className="fas fa-cogs me-2" style={{ color: '#E11D48' }}></i>
              Our Services
            </h6>
            <ul className="list-unstyled" style={{ fontSize: '0.84rem' }}>
              {[
                'Academic Coaching',
                'Computer Training',
                'Career Consultancy',
                'IELTS Preparation',
                'Entry Test Prep',
                'Placement Support'
              ].map((service) => (
                <li key={service} className="mb-1">
                  <a
                    href="#"
                    className="d-flex align-items-center gap-2"
                    style={{
                      color: '#DED7EC',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      padding: '2px 0'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#FDE047';
                      e.currentTarget.style.transform = 'translateX(8px)';
                      e.currentTarget.style.paddingLeft = '8px';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#DED7EC';
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.paddingLeft = '0';
                    }}
                  >
                    <i className="fas fa-chevron-right" style={{ fontSize: '0.55rem', color: '#E11D48', opacity: 0.9 }}></i>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Contact, Map & Subscribe ── */}
          <div className="col-lg-4 col-md-6">
            <h6 className="text-white fw-700 mb-3" style={{
              fontSize: '0.9rem',
              letterSpacing: '0.5px',
              borderBottom: '2px solid rgba(199,182,220,0.3)',
              paddingBottom: '7px'
            }}>
              <i className="fas fa-address-card me-2" style={{ color: '#FDE047' }}></i>
              Get in Touch
            </h6>
            
            <div style={{ fontSize: '0.84rem', color: '#DED7EC' }}>
              <p className="mb-2 d-flex align-items-start gap-3">
                <i className="fas fa-map-marker-alt mt-1" style={{ color: '#FDE047', fontSize: '1rem', minWidth: '18px' }}></i>
                <span>123 Education Street, City, State, Country</span>
              </p>
              <p className="mb-2 d-flex align-items-center gap-3">
                <i className="fas fa-phone" style={{ color: '#FDE047', fontSize: '1rem', minWidth: '18px' }}></i>
                <span>+92 300 1234567</span>
              </p>
              <p className="mb-3 d-flex align-items-center gap-3">
                <i className="fas fa-envelope" style={{ color: '#FDE047', fontSize: '1rem', minWidth: '18px' }}></i>
                <span>info@zenithacademy.com</span>
              </p>
            </div>

            {/* ── MINI GOOGLE MAP ── */}
            <div 
              className="rounded-4 overflow-hidden mb-2"
              style={{
                border: '1px solid rgba(199,182,220,0.35)',
                height: '86px',
                background: 'rgba(255,255,255,0.08)',
                position: 'relative'
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.4280947562797!2d85.47792357519222!3d26.019545477190835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed0c556c5fd9dd%3A0x20c0b56190995871!2sZenith%20Computer%20Classes!5e0!3m2!1sen!2sin!4v1781708439272!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Zenith Academy Location"
              />
              <div 
                style={{
                  position: 'absolute',
                  bottom: '8px',
                  right: '8px',
                  background: 'rgba(100,38,126,0.9)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.6rem',
                  color: '#FDE047',
                  backdropFilter: 'blur(4px)',
                  border: '1px solid #C7B6DC'
                }}
              >
                <i className="fas fa-map-pin me-1"></i>
                Zenith Academy
              </div>
            </div>

            {/* ── SUBSCRIBE SECTION ── */}
            <div 
              className="rounded-4 p-2"
              style={{
                background: 'linear-gradient(135deg, rgba(116,52,143,0.55), rgba(225,29,72,0.18))',
                border: '1px solid rgba(199,182,220,0.35)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 30px rgba(0,0,0,0.15)'
              }}
            >
              <div className="d-flex align-items-center gap-2 mb-2">
                <i className="fas fa-bell" style={{ color: '#FDE047' }}></i>
                  <span className="fw-700" style={{ color: '#FFFFFF', fontSize: '0.8rem' }}>
                  Subscribe for Updates
                </span>
                <span 
                  className="ms-auto rounded-pill px-2 py-1"
                  style={{
                    background: '#E11D48',
                    color: '#FFFFFF',
                    fontSize: '0.6rem',
                    fontWeight: 700,
                    animation: 'pulse 2s ease-in-out infinite'
                  }}
                >
                  NEW
                </span>
              </div>
              
              <form onSubmit={handleSubscribe} className="d-flex gap-2">
                <input
                  type="email"
                  className="form-control form-control-sm border-0 rounded-pill"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    background: 'rgba(199,182,220,0.28)',
                    color: '#FFFFFF',
                    padding: '8px 14px',
                    fontSize: '0.8rem'
                  }}
                />
                <button
                  type="submit"
                  className="btn rounded-pill px-3 fw-bold flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #E11D48, #74348F)',
                    color: '#FFFFFF',
                    transition: 'all 0.3s ease',
                    fontSize: '0.8rem',
                    border: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(225,29,72,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <i className="fas fa-paper-plane me-1"></i>
                  Subscribe
                </button>
              </form>
              
              {subscribed && (
                <div 
                  className="mt-2 text-center rounded-pill py-1"
                  style={{
                    background: 'rgba(253,224,71,0.16)',
                    color: '#FDE047',
                    fontSize: '0.8rem',
                    animation: 'fadeIn 0.5s ease'
                  }}
                >
                  <i className="fas fa-check-circle me-1"></i>
                  Subscribed successfully! 🎉
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════ BOTTOM BAR ═══════════ */}
      <div style={{ 
        borderTop: '1px solid rgba(199,182,220,0.18)',
        background: 'rgba(40,10,55,0.35)',
        marginTop: '24px'
      }}>
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center py-3" style={{ fontSize: '0.8rem' }}>
            <div style={{ color: '#DED7EC' }}>
              <i className="fas fa-copyright me-1"></i>
              {currentYear} Zenith Academy. All rights reserved. 
              <span className="d-none d-md-inline mx-2">|</span>
              <span style={{ color: '#FDE047', display: 'inline-block' }}>
                <i className="fas fa-code me-1"></i>
                Success Has No End Point
              </span>
            </div>
            
            <div className="d-flex gap-4 mt-2 mt-md-0">
              <a 
                href="#" 
                className="d-flex align-items-center gap-1"
                style={{ 
                  color: '#C7B6DC', 
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FDE047';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#C7B6DC';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <i className="fas fa-lock" style={{ fontSize: '0.7rem' }}></i>
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="d-flex align-items-center gap-1"
                style={{ 
                  color: '#C7B6DC', 
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#E11D48';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#C7B6DC';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <i className="fas fa-file-contract" style={{ fontSize: '0.7rem' }}></i>
                Terms
              </a>
              <a 
                href="#" 
                className="d-flex align-items-center gap-1"
                style={{ 
                  color: '#C7B6DC', 
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#FDE047';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#C7B6DC';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <i className="fas fa-sitemap" style={{ fontSize: '0.7rem' }}></i>
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════ ANIMATIONS ═══════════ */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(0.95); }
        }
        
        .fw-800 { font-weight: 800; }
        .fw-700 { font-weight: 700; }
        
        /* Form input focus */
        .form-control:focus {
          box-shadow: 0 0 0 3px rgba(199,182,220,0.35) !important;
          background: rgba(199,182,220,0.35) !important;
        }
        
        .form-control::placeholder {
          color: rgba(255,255,255,0.7);
        }
        
        /* Smooth scroll for footer */
        footer {
          scroll-margin-top: 0;
        }
        
        /* Map hover effect */
        .map-container:hover {
          border-color: #C7B6DC !important;
          box-shadow: 0 0 30px rgba(199,182,220,0.2);
        }
        
        /* Responsive adjustments */
        @media (max-width: 768px) {
          footer {
            margin-top: 40px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
