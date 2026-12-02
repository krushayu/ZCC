import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const elements = document.querySelectorAll('.animate-section');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const journeySteps = [
    { step: 'Dream', icon: 'fa-star', color: '#74348F', desc: 'Every journey begins with a dream' },
    { step: 'Learning', icon: 'fa-book', color: '#7C3899', desc: 'Acquire knowledge and skills' },
    { step: 'Skill Development', icon: 'fa-tools', color: '#74348F', desc: 'Build practical expertise' },
    { step: 'Practical Experience', icon: 'fa-laptop-code', color: '#E11D48', desc: 'Apply learning to real projects' },
    { step: 'Certification', icon: 'fa-certificate', color: '#64267E', desc: 'Validate your achievements' },
    { step: 'Career Growth', icon: 'fa-chart-line', color: '#74348F', desc: 'Advance in your career' },
    { step: 'Success', icon: 'fa-trophy', color: '#E11D48', desc: 'Achieve your goals' },
    { step: 'Continuous Growth', icon: 'fa-infinity', color: '#6B2D86', desc: 'Keep learning and improving' },
  ];

  const afterJoiningCards = [
    { 
      icon: 'fa-graduation-cap', 
      title: 'Learn Foundations', 
      desc: 'Build strong academic and technical fundamentals.',
      color: '#74348F'
    },
    { 
      icon: 'fa-code', 
      title: 'Develop Skills', 
      desc: 'Gain practical and industry-relevant expertise.',
      color: '#7C3899'
    },
    { 
      icon: 'fa-project-diagram', 
      title: 'Work on Projects', 
      desc: 'Apply knowledge through hands-on learning.',
      color: '#E11D48'
    },
    { 
      icon: 'fa-user-tie', 
      title: 'Build Confidence', 
      desc: 'Improve communication, presentation, and professional abilities.',
      color: '#64267E'
    },
    { 
      icon: 'fa-award', 
      title: 'Earn Certification', 
      desc: 'Validate your achievements and skills.',
      color: '#74348F'
    },
    { 
      icon: 'fa-rocket', 
      title: 'Prepare for Success', 
      desc: 'Become ready for higher education, employment, and future opportunities.',
      color: '#6B2D86'
    },
  ];

  const aspirations = [
    'Software Developer', 'Teacher', 'Entrepreneur', 'Government Officer',
    'Graphic Designer', 'Accountant', 'Data Analyst', 'Business Professional',
    'Web Developer', 'Digital Creator'
  ];

  const successTimeline = [
    'School Success', 'College Success', 'Skill Success', 
    'Career Success', 'Life Success', 'New Goals', 'New Achievements'
  ];

  return (
    <div style={{ 
      fontFamily: "'Ek Mukta', 'Segoe UI', system-ui, sans-serif",
      overflow: 'hidden'
    }}>

      {/* ═══════════ SECTION 1: HERO STORY ═══════════ */}
      <section 
        className="position-relative overflow-hidden"
        id="hero"
        style={{
          background: '#FFFFFF',
          padding: '48px 0 64px',
          borderBottom: '1px solid #DED7EC'
        }}
      >
        {/* Subtle Soft Lilac Ambient Accent */}
        <div
          style={{
            position: 'absolute',
            top: '-120px',
            left: '-100px',
            width: '380px',
            height: '380px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(222,215,236,0.5) 0%, rgba(255,255,255,0) 70%)',
            pointerEvents: 'none'
          }}
        />

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div>
                <span 
                  className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                  style={{
                    background: '#DED7EC',
                    color: '#74348F',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                    border: '1px solid #C7B6DC'
                  }}
                >
                  <i className="fas fa-quote-left" style={{ color: '#E11D48' }}></i>
                  <span>Your Journey Starts Here</span>
                </span>
                
                <h1 
                  className="fw-800 mb-3"
                  style={{
                    fontSize: 'clamp(2.25rem, 4.2vw, 3.45rem)',
                    lineHeight: 1.12,
                    letterSpacing: '-0.02em',
                    color: '#64267E'
                  }}
                >
                  Every Great Journey<br />
                  <span style={{ 
                    background: 'linear-gradient(130deg, #E11D48, #74348F)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Begins With a Dream.
                  </span>
                </h1>

                <div className="mb-4" style={{ fontSize: '1.05rem', color: '#64267E', opacity: 0.88, maxWidth: '560px', lineHeight: 1.7 }}>
                  <p className="mb-2">
                    <i className="fas fa-quote-left me-2" style={{ color: '#74348F', opacity: 0.6 }}></i>
                    Every student starts with a dream — academic success, professional skills, or building a rewarding career.
                  </p>
                  <p className="mb-0" style={{ fontWeight: 600, color: '#74348F' }}>
                    At Zenith Computer Academy, we help transform those dreams into achievements through education, technology, practical learning, and career guidance.
                  </p>
                </div>

                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/courses" className="btn rounded-pill px-4 py-3 fw-bold"
                    style={{
                      background: 'linear-gradient(135deg, #74348F, #64267E)',
                      color: '#FFFFFF',
                      boxShadow: '0 8px 24px rgba(116,52,143,0.28)',
                      transition: 'all 0.3s ease',
                      border: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.boxShadow = '0 12px 32px rgba(116,52,143,0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(116,52,143,0.28)';
                    }}
                  >
                    <i className="fas fa-graduation-cap me-2"></i>
                    Explore Courses
                  </Link>
                  <Link to="/contact" className="btn rounded-pill px-4 py-3 fw-bold"
                    style={{
                      background: '#FFFFFF',
                      color: '#E11D48',
                      border: '2px solid #E11D48',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#E11D48';
                      e.currentTarget.style.color = '#FFFFFF';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#FFFFFF';
                      e.currentTarget.style.color = '#E11D48';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <i className="fas fa-headset me-2"></i>
                    Talk to Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Side - about_top.png */}
            <div className="col-lg-6 text-center">
              <img
                src="/about_top.png"
                alt="Students learning and achieving academic goals at Zenith Computer Academy"
                className="img-fluid"
                style={{
                  maxWidth: '520px',
                  width: '100%',
                  maxHeight: '460px',
                  objectFit: 'contain'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 2: WHY WE STARTED ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="why"
        style={{ background: '#FFFFFF' }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 text-center">
              <span 
                className="d-inline-block px-4 py-2 rounded-pill mb-4"
                style={{
                  background: 'rgba(225,29,72,0.1)',
                  color: '#E11D48',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '2px'
                }}
              >
                <i className="fas fa-heart me-2"></i>
                WHY WE STARTED
              </span>
              <h2 className="display-4 fw-800 mb-4" style={{ color: '#64267E' }}>
                Why <span style={{ color: '#74348F' }}>Zenith Computer Academy</span> Exists
              </h2>
              <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <p className="fs-5 mb-4" style={{ color: '#64267E', opacity: 0.85, lineHeight: 1.8 }}>
                  Many talented students struggle not because they lack potential, but because they 
                  lack guidance, opportunities, practical exposure, and the right direction.
                </p>
                <div 
                  className="p-4 rounded-4 mb-4"
                  style={{
                    background: 'linear-gradient(135deg, rgba(222,215,236,0.55), rgba(199,182,220,0.35))',
                    borderLeft: '4px solid #74348F'
                  }}
                >
                  <p className="fs-5 mb-0" style={{ color: '#64267E', fontWeight: 600 }}>
                    <i className="fas fa-quote-left me-2" style={{ color: '#74348F' }}></i>
                    Zenith Computer Academy was created to bridge the gap between education and real-world success.
                  </p>
                </div>
                <p style={{ color: '#9E95AD', lineHeight: 1.8 }}>
                  We believe learning should not end with a classroom lecture or a certificate. 
                  It should build confidence, skills, opportunities, and lifelong growth.
                </p>
                <p style={{ lineHeight: 1.8, fontWeight: 600, color: '#74348F' }}>
                  Our goal is to help students discover their strengths, develop practical expertise, 
                  and prepare for the future with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 3: THE ZENITH JOURNEY ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="journey"
        style={{ background: '#DED7EC' }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-4 py-2 rounded-pill mb-4"
              style={{
                background: 'rgba(116,52,143,0.12)',
                color: '#74348F',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px'
              }}
            >
              <i className="fas fa-route me-2"></i>
              THE ZENITH JOURNEY
            </span>
            <h2 className="display-4 fw-800 mb-3" style={{ color: '#64267E' }}>
              Your Path to <span style={{ color: '#74348F' }}>Success</span>
            </h2>
            <p style={{ color: '#6B2D86', opacity: 0.85, maxWidth: '600px', margin: '0 auto' }}>
              At Zenith Computer Academy, success is not treated as a final destination. 
              It is a journey of continuous improvement, learning, and achievement.
            </p>
          </div>

          <div className="position-relative py-4">
            {/* Vertical Line */}
            <div 
              className="position-absolute start-50 translate-middle-x d-none d-md-block"
              style={{
                top: 0,
                bottom: 0,
                width: '4px',
                background: 'linear-gradient(180deg, #74348F, #E11D48, #74348F)',
                borderRadius: '2px',
                opacity: 0.25
              }}
            />

            <div className="row g-4">
              {journeySteps.map((step, index) => (
                <div key={index} className="col-12">
                  <div 
                    className={`d-flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                    style={{ alignItems: 'center' }}
                  >
                    <div className="col-md-5">
                      <div 
                        className="p-4 rounded-4"
                        style={{
                          background: '#FFFFFF',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid #C7B6DC',
                          boxShadow: '0 4px 20px rgba(100,38,126,0.06)',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateX(8px)';
                          e.currentTarget.style.boxShadow = '0 8px 30px rgba(116,52,143,0.14)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateX(0)';
                          e.currentTarget.style.boxShadow = '0 4px 20px rgba(100,38,126,0.06)';
                        }}
                      >
                        <div className="d-flex align-items-center gap-3">
                          <div 
                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                            style={{
                              width: '50px',
                              height: '50px',
                              background: `linear-gradient(135deg, ${step.color}, #7C3899)`,
                              color: '#FFFFFF',
                              fontSize: '1.5rem'
                            }}
                          >
                            <i className={`fas ${step.icon}`}></i>
                          </div>
                          <div>
                            <h5 className="fw-700 mb-1" style={{ color: '#64267E' }}>
                              {step.step}
                            </h5>
                            <p style={{ color: '#9E95AD', fontSize: '0.9rem', margin: 0 }}>
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-2 text-center">
                      <div 
                        className="d-inline-flex align-items-center justify-content-center rounded-circle"
                        style={{
                          width: '40px',
                          height: '40px',
                          background: index % 2 === 0 ? '#74348F' : '#E11D48',
                          color: '#FFFFFF',
                          fontWeight: 800,
                          fontSize: '0.9rem'
                        }}
                      >
                        {index + 1}
                      </div>
                    </div>
                    <div className="col-md-5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 4: AFTER JOINING ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="after-joining"
        style={{ background: '#FFFFFF' }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-4 py-2 rounded-pill mb-4"
              style={{
                background: 'rgba(225,29,72,0.1)',
                color: '#E11D48',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px'
              }}
            >
              <i className="fas fa-rocket me-2"></i>
              WHAT HAPPENS AFTER JOINING
            </span>
            <h2 className="display-4 fw-800 mb-3" style={{ color: '#64267E' }}>
              Your <span style={{ color: '#E11D48' }}>Transformation</span> Begins
            </h2>
          </div>

          <div className="row g-4">
            {afterJoiningCards.map((card, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div 
                  className="p-4 rounded-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    backdropFilter: 'blur(10px)',
                    border: `1px solid #C7B6DC`,
                    boxShadow: '0 4px 20px rgba(100,38,126,0.06)',
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                    transform: activeCard === index ? 'scale(1.02)' : 'scale(1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = `0 12px 40px ${card.color}26`;
                    e.currentTarget.style.borderColor = card.color;
                    setActiveCard(index);
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(100,38,126,0.06)';
                    e.currentTarget.style.borderColor = '#C7B6DC';
                    setActiveCard(null);
                  }}
                >
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: `linear-gradient(135deg, ${card.color}1A, #DED7EC66)`,
                      fontSize: '1.8rem',
                      color: card.color
                    }}
                  >
                    <i className={`fas ${card.icon}`}></i>
                  </div>
                  <h5 className="fw-700 mb-2" style={{ color: '#64267E' }}>
                    {card.title}
                  </h5>
                  <p style={{ color: '#9E95AD', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 5: THE ZENITH DIFFERENCE ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="difference"
        style={{ background: '#DED7EC' }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-4 py-2 rounded-pill mb-4"
              style={{
                background: 'rgba(116,52,143,0.12)',
                color: '#74348F',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px'
              }}
            >
              <i className="fas fa-balance-scale me-2"></i>
              THE ZENITH DIFFERENCE
            </span>
            <h2 className="display-4 fw-800 mb-3" style={{ color: '#64267E' }}>
              Traditional vs <span style={{ color: '#74348F' }}>Zenith Computer Academy</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div 
                className="p-4 rounded-4 h-100"
                style={{
                  background: '#FFFFFF',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid #C7B6DC',
                  boxShadow: '0 4px 20px rgba(100,38,126,0.06)'
                }}
              >
                <h4 className="fw-700 mb-4" style={{ color: '#9E95AD' }}>
                  <i className="fas fa-book me-2"></i>
                  Traditional Learning
                </h4>
                <ul className="list-unstyled">
                  {['Theory Focused', 'Exam-Oriented', 'Limited Practical Exposure', 'Passive Learning', 'Short-Term Goals'].map((item, i) => (
                    <li key={i} className="d-flex align-items-center gap-2 mb-3 pb-2" style={{ borderBottom: i < 4 ? '1px solid #DED7EC' : 'none' }}>
                      <i className="fas fa-times-circle" style={{ color: '#E11D48', fontSize: '1.1rem' }}></i>
                      <span style={{ color: '#64267E', opacity: 0.78, fontSize: '0.95rem' }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-md-6">
              <div 
                className="p-4 rounded-4 h-100"
                style={{
                  background: '#FFFFFF',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid #74348F',
                  boxShadow: '0 4px 24px rgba(116,52,143,0.14)'
                }}
              >
                <h4 className="fw-700 mb-4" style={{ color: '#74348F' }}>
                  <i className="fas fa-star me-2" style={{ color: '#FDE047', WebkitTextStroke: '0.5px #74348F' }}></i>
                  Zenith Computer Academy
                </h4>
                <ul className="list-unstyled">
                  {['Practical + Theory', 'Skill-Oriented', 'Real-World Learning', 'Personalized Guidance', 'Long-Term Growth'].map((item, i) => (
                    <li key={i} className="d-flex align-items-center gap-2 mb-3 pb-2" style={{ borderBottom: i < 4 ? '1px solid #DED7EC' : 'none' }}>
                      <i className="fas fa-check-circle" style={{ color: '#74348F', fontSize: '1.1rem' }}></i>
                      <span style={{ color: '#64267E', fontSize: '0.95rem', fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 6: WALL OF ASPIRATIONS ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="aspirations"
        style={{ background: '#FFFFFF' }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-4 py-2 rounded-pill mb-4"
              style={{
                background: 'rgba(225,29,72,0.1)',
                color: '#E11D48',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px'
              }}
            >
              <i className="fas fa-users me-2"></i>
              WALL OF ASPIRATIONS
            </span>
            <h2 className="display-4 fw-800 mb-3" style={{ color: '#64267E' }}>
              Different Dreams. <span style={{ color: '#E11D48' }}>One Destination.</span>
            </h2>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
            {aspirations.map((aspiration, index) => (
              <div
                key={index}
                className="rounded-pill px-4 py-2"
                style={{
                  background: index % 2 === 0 
                    ? '#DED7EC'
                    : 'rgba(225,29,72,0.08)',
                  border: `1px solid ${index % 2 === 0 ? '#C7B6DC' : 'rgba(225,29,72,0.28)'}`,
                  color: index % 2 === 0 ? '#74348F' : '#E11D48',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = `0 8px 25px ${index % 2 === 0 ? 'rgba(116,52,143,0.18)' : 'rgba(225,29,72,0.18)'}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <i className={`fas ${index % 2 === 0 ? 'fa-star' : 'fa-arrow-right'} me-2`}></i>
                {aspiration}
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <p className="fs-5" style={{ color: '#64267E', opacity: 0.85 }}>
              <i className="fas fa-quote-left me-2" style={{ color: '#74348F' }}></i>
              No matter where a student begins, Zenith Computer Academy helps them move closer to their goals.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 7: SUCCESS HAS NO END POINT ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="success"
        style={{
          background: 'linear-gradient(135deg, #64267E, #6B2D86, #7C3899)',
          color: '#FFFFFF'
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span 
                className="d-inline-block px-4 py-2 rounded-pill mb-4"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  color: '#FDE047',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '2px',
                  border: '1px solid rgba(199,182,220,0.35)'
                }}
              >
                <i className="fas fa-infinity me-2"></i>
                SUCCESS HAS NO END POINT
              </span>
              <h2 className="display-4 fw-800 mb-4 text-white">
                Success is a <span style={{ color: '#FDE047' }}>Continuous</span> Journey
              </h2>
              <p style={{ color: '#FFFFFF', fontSize: '1.1rem', lineHeight: 1.8 }}>
                Success is not a destination that can be reached once and forever.
              </p>
              <p style={{ color: '#DED7EC', fontSize: '1rem', lineHeight: 1.8 }}>
                Every achievement becomes the foundation for the next opportunity.
              </p>
              <p style={{ color: '#FDE047', fontSize: '1rem', lineHeight: 1.8, fontWeight: 600 }}>
                At Zenith Computer Academy, we encourage students to keep learning, growing, 
                and reaching higher throughout their lives.
              </p>
            </div>

            <div className="col-lg-6">
              <div className="position-relative p-4">
                <div className="d-flex flex-column gap-2">
                  {successTimeline.map((item, index) => (
                    <div
                      key={index}
                      className="d-flex align-items-center gap-3 p-2 rounded-3"
                      style={{
                        background: index % 2 === 0 
                          ? 'rgba(255,255,255,0.1)' 
                          : 'rgba(225,29,72,0.18)',
                        border: `1px solid ${index % 2 === 0 ? 'rgba(199,182,220,0.35)' : 'rgba(225,29,72,0.45)'}`,
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateX(8px)';
                        e.currentTarget.style.background = index % 2 === 0 
                          ? 'rgba(255,255,255,0.2)' 
                          : 'rgba(225,29,72,0.28)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateX(0)';
                        e.currentTarget.style.background = index % 2 === 0 
                          ? 'rgba(255,255,255,0.1)' 
                          : 'rgba(225,29,72,0.18)';
                      }}
                    >
                      <div 
                        className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{
                          width: '30px',
                          height: '30px',
                          background: index % 2 === 0 ? '#FDE047' : '#E11D48',
                          color: index % 2 === 0 ? '#64267E' : '#FFFFFF',
                          fontWeight: 800,
                          fontSize: '0.8rem'
                        }}
                      >
                        {index + 1}
                      </div>
                      <span style={{ color: '#FFFFFF', fontSize: '0.95rem', fontWeight: 600 }}>
                        {item}
                      </span>
                      {index < successTimeline.length - 1 && (
                        <i className="fas fa-arrow-down ms-auto" style={{ color: '#C7B6DC' }}></i>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SECTION 8: LETTER TO STUDENTS ═══════════ */}
      <section 
        className="py-5 animate-section"
        id="letter"
        style={{ 
          background: '#DED7EC',
          position: 'relative'
        }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div 
                className="p-4 p-md-5 rounded-4"
                style={{
                  background: '#FFFFFF',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid #C7B6DC',
                  boxShadow: '0 20px 60px rgba(100,38,126,0.1)',
                  position: 'relative'
                }}
              >
                {/* Decorative Element */}
                <div 
                  className="position-absolute"
                  style={{
                    top: '-15px',
                    right: '30px',
                    fontSize: '3rem',
                    opacity: 0.14,
                    color: '#E11D48'
                  }}
                >
                  <i className="fas fa-quote-right"></i>
                </div>

                <div className="text-center mb-4">
                  <span 
                    className="d-inline-block px-4 py-2 rounded-pill mb-4"
                    style={{
                      background: '#DED7EC',
                      color: '#74348F',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      letterSpacing: '2px'
                    }}
                  >
                    <i className="fas fa-envelope me-2"></i>
                    A LETTER TO EVERY STUDENT
                  </span>
                </div>

                <div style={{ 
                  fontFamily: "'Georgia', 'Times New Roman', serif",
                  color: '#64267E',
                  lineHeight: 2.2,
                  fontSize: '1.05rem'
                }}>
                  <p className="mb-4" style={{ fontSize: '1.2rem', fontWeight: 600, color: '#74348F' }}>
                    Dear Student,
                  </p>
                  
                  <p>
                    Your background does not define your future.
                  </p>
                  
                  <p>
                    Your determination, discipline, and willingness to learn are what truly shape your journey.
                  </p>
                  
                  <p>
                    Every expert was once a beginner.<br />
                    Every achievement started with a first step.
                  </p>
                  
                  <p>
                    Whether your goal is academic excellence, professional skills, or career success, 
                    remember that growth is a continuous process.
                  </p>
                  
                  <div 
                    className="p-3 my-4 rounded-3"
                    style={{
                      background: 'rgba(222,215,236,0.55)',
                      borderLeft: '4px solid #74348F'
                    }}
                  >
                    <p className="mb-0 fw-700" style={{ fontSize: '1.1rem', color: '#64267E' }}>
                      Keep learning.<br />
                      Keep improving.<br />
                      Keep moving forward.
                    </p>
                  </div>
                  
                  <p className="fw-700" style={{ color: '#E11D48', fontSize: '1.15rem' }}>
                    Success Has No End Point.
                  </p>
                  
                  <p style={{ marginTop: '30px', color: '#74348F', fontWeight: 600 }}>
                    — Zenith Computer Academy
                  </p>
                </div>

                {/* Decorative Signature Line */}
                <div 
                  className="mt-4 pt-3 text-center"
                  style={{
                    borderTop: '2px solid #DED7EC'
                  }}
                >
                  <Link 
                    to="/contact" 
                    className="btn rounded-pill px-5 py-2 fw-bold"
                    style={{
                      background: 'linear-gradient(135deg, #74348F, #64267E)',
                      color: '#FFFFFF',
                      transition: 'all 0.3s ease',
                      border: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 8px 25px rgba(116,52,143,0.32)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <i className="fas fa-paper-plane me-2"></i>
                    Start Your Journey Today
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ ANIMATIONS ═══════════ */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.8; }
        }

        .animate-section {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-content {
          opacity: 0;
          transform: translateX(-30px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-section.visible .hero-content {
          opacity: 1;
          transform: translateX(0);
        }

        .fw-800 { font-weight: 800; }
        .fw-700 { font-weight: 700; }

        @media (max-width: 768px) {
          .display-1 { font-size: 3rem; }
          .display-4 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
};

export default AboutPage;
