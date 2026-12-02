import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const mapSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.4280947562797!2d85.47792357519222!3d26.019545477190835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed0c556c5fd9dd%3A0x20c0b56190995871!2sZenith%20Computer%20Classes!5e0!3m2!1sen!2sin!4v1781708439272!5m2!1sen!2sin';

const schoolClasses = [
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12'
];

const subjects = [
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Social Science',
  'Commerce'
];

const competitiveClasses = [
  'Foundation Course',
  'Olympiad Preparation',
  'NTSE / Scholarship Exams',
  'Bihar Board Exam Preparation',
  'CBSE Exam Preparation',
  'Entrance Test Guidance',
  'General Competition Basics',
  'Interview & Communication Skills'
];

const features = [
  {
    icon: 'fa-users',
    title: 'Expert Faculty',
    desc: 'Experienced teachers with deep subject knowledge and teaching excellence.'
  },
  {
    icon: 'fa-book',
    title: 'Comprehensive Curriculum',
    desc: 'Well-structured syllabus aligned with board and competitive exam patterns.'
  },
  {
    icon: 'fa-pencil-alt',
    title: 'Regular Assessments',
    desc: 'Weekly tests, assignments, and performance tracking for continuous improvement.'
  },
  {
    icon: 'fa-chalkboard-teacher',
    title: 'Doubt Support',
    desc: 'Personalized doubt-clearing sessions and one-on-one mentoring.'
  }
];

const achievements = [
  { number: '1000+', label: 'Students Trained', icon: 'fa-user-graduate' },
  { number: '95%', label: 'Exam Success Rate', icon: 'fa-trophy' },
  { number: '25+', label: 'Expert Faculty', icon: 'fa-chalkboard-teacher' },
  { number: '10+', label: 'Years of Excellence', icon: 'fa-award' }
];

const faqs = [
  {
    q: 'What classes do you offer coaching for?',
    a: 'We offer comprehensive coaching for Classes 7th to 12th across all major subjects including Mathematics, Science, Physics, Chemistry, Biology, English, Social Science, and Commerce.'
  },
  {
    q: 'Do you provide competitive exam preparation?',
    a: 'Yes, we offer specialized competitive preparation including Foundation Course, Olympiad Preparation, NTSE/Scholarship Exams, Board Exam Preparation, and Entrance Test Guidance.'
  },
  {
    q: 'What is the batch size?',
    a: 'We maintain small batch sizes of 20-25 students to ensure personalized attention and effective learning.'
  },
  {
    q: 'Do you provide study materials?',
    a: 'Yes, we provide comprehensive study materials, practice sheets, and reference notes for all subjects and competitive exams.'
  }
];

export default function Coaching() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.animate-section');
    elements.forEach((el) => observer.observe(el));

    return () => elements.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      
      {/* ═══════════ HERO SECTION ═══════════ */}
      <section
        className="position-relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #DED7EC 62%, rgba(199,182,220,0.5) 100%)',
          padding: '80px 0 60px',
          borderBottom: '1px solid #C7B6DC'
        }}
      >
        {/* Floating Particles */}
        <div className="position-absolute w-100 h-100" style={{ top: 0, left: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="position-absolute rounded-circle"
              style={{
                width: (i % 4 + 2) * 3 + 'px',
                height: (i % 4 + 2) * 3 + 'px',
                background: i % 2 === 0 ? '#74348F' : '#E11D48',
                opacity: 0.08 + (i % 3) * 0.05,
                top: ((i * 37) % 90) + 5 + '%',
                left: ((i * 53) % 90) + 5 + '%',
                animation: `float ${12 + (i % 5) * 3}s infinite ease-in-out`,
                animationDelay: (i % 5) + 's'
              }}
            />
          ))}
        </div>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span
                className="d-inline-block px-4 py-2 rounded-pill mb-3"
                style={{
                  background: '#DED7EC',
                  color: '#74348F',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  letterSpacing: '1px',
                  border: '1px solid #C7B6DC'
                }}
              >
                <i className="fas fa-chalkboard-teacher me-2"></i>
                SCHOOL & COMPETITIVE COACHING
              </span>
              <h1 className="fw-800 mb-3" style={{ color: '#64267E', lineHeight: 1.15, fontSize: '3.2rem' }}>
                Coaching for <span style={{ color: '#74348F' }}>Classes 7-12</span> <br />
                and <span style={{ color: '#E11D48' }}>Competitive Preparation</span>
              </h1>
              <p style={{ color: '#64267E', opacity: 0.85, fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 680 }}>
                Zenith Academy provides focused coaching for school students from Class 7 to 12, along with
                foundation and competitive preparation classes designed to build strong concepts, confidence,
                and exam readiness.
              </p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                {['Daily Practice', 'Doubt Support', 'Exam Focused', 'Concept Clarity'].map((item) => (
                  <span
                    key={item}
                    className="rounded-pill px-3 py-2"
                    style={{
                      background: '#FFFFFF',
                      color: '#74348F',
                      border: '1px solid #C7B6DC',
                      fontWeight: 700,
                      fontSize: '0.88rem'
                    }}
                  >
                    <i className="fas fa-check-circle me-2"></i>
                    {item}
                  </span>
                ))}
              </div>
              <div className="d-flex gap-3 mt-4 flex-wrap">
                <Link to={`/new_addmission_${new Date().getFullYear()}`} className="btn rounded-pill px-5 py-3 fw-bold"
                  style={{
                    background: 'linear-gradient(135deg, #74348F, #64267E)',
                    color: '#FFFFFF',
                    boxShadow: '0 8px 32px rgba(116,52,143,0.3)',
                    transition: 'all 0.3s ease',
                    border: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(116,52,143,0.42)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(116,52,143,0.3)';
                  }}
                >
                  <i className="fas fa-phone me-2"></i>
                  Enroll Now
                </Link>
                <Link to="/about/zenith_computer_academy" className="btn rounded-pill px-5 py-3 fw-bold"
                  style={{
                    background: 'rgba(225,29,72,0.08)',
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
                    e.currentTarget.style.background = 'rgba(225,29,72,0.08)';
                    e.currentTarget.style.color = '#E11D48';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <i className="fas fa-info-circle me-2"></i>
                  Learn More
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div
                className="rounded-4 p-4 h-100"
                style={{
                  background: '#FFFFFF',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid #C7B6DC',
                  boxShadow: '0 12px 36px rgba(100,38,126,0.1)'
                }}
              >
                <div className="text-center mb-3">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-2"
                    style={{
                      width: '70px',
                      height: '70px',
                      background: '#DED7EC',
                      fontSize: '2.5rem'
                    }}
                  >
                    <i className="fas fa-graduation-cap" style={{ color: '#74348F' }}></i>
                  </div>
                  <h3 className="fw-800" style={{ color: '#64267E' }}>Why Choose Us?</h3>
                </div>
                <ul className="list-unstyled">
                  {[
                    'Expert Faculty Members',
                    'Small Batch Sizes',
                    'Regular Mock Tests',
                    'Personalized Attention',
                    'Comprehensive Study Material'
                  ].map((item, i) => (
                    <li key={i} className="d-flex align-items-center gap-2 mb-2 p-2 rounded-3"
                      style={{
                        background: i % 2 === 0 ? 'rgba(222,215,236,0.5)' : 'rgba(225,29,72,0.05)',
                        border: '1px solid #DED7EC'
                      }}
                    >
                      <i className="fas fa-check-circle" style={{ color: i % 2 === 0 ? '#74348F' : '#E11D48' }}></i>
                      <span style={{ color: '#64267E', fontWeight: 600 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Wave */}
        <div 
          className="position-absolute bottom-0 start-0 w-100"
          style={{ 
            height: '80px',
            background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1440 80\'%3E%3Cpath fill=\'%23ffffff\' d=\'M0,40 C240,70 480,10 720,40 C960,70 1200,10 1440,40 L1440,80 L0,80Z\'/%3E%3C/svg%3E")',
            backgroundSize: 'cover',
            backgroundPosition: 'bottom'
          }}
        />
      </section>

      {/* ═══════════ ACHIEVEMENTS ═══════════ */}
      <section className="py-4" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="row g-4">
            {achievements.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div
                  id={`stat-${index}`}
                  className={`animate-section text-center p-4 rounded-4 h-100 ${isVisible[`stat-${index}`] ? 'visible' : ''}`}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DED7EC',
                    boxShadow: '0 4px 20px rgba(116,52,143,0.06)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(116,52,143,0.14)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(116,52,143,0.06)';
                  }}
                >
                  <i className={`fas ${stat.icon}`} style={{ fontSize: '2.5rem', color: index % 2 === 0 ? '#74348F' : '#E11D48', marginBottom: '8px' }}></i>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: '#64267E' }}>
                    {stat.number}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#9E95AD', fontWeight: 600 }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ ACADEMIC COACHING ═══════════ */}
      <section id="academic" className={`py-5 animate-section ${isVisible.academic ? 'visible' : ''}`} style={{ background: 'rgba(222,215,236,0.32)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="d-inline-block px-3 py-1 rounded-pill mb-3" 
              style={{ background: 'rgba(225,29,72,0.1)', color: '#E11D48', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px' }}>
              <i className="fas fa-book-open me-2"></i>
              ACADEMIC COACHING
            </span>
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Classes <span style={{ color: '#74348F' }}>7th to 12th</span>
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '600px', margin: '0 auto' }}>
              Comprehensive coaching for all major subjects with expert faculty
            </p>
          </div>

          <div className="row g-4 mb-5">
            {schoolClasses.map((item, index) => (
              <div key={item} className="col-6 col-md-4 col-lg-2">
                <div
                  className="text-center rounded-4 p-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: `2px solid ${index % 2 === 0 ? '#C7B6DC' : 'rgba(225,29,72,0.28)'}`,
                    color: index % 2 === 0 ? '#74348F' : '#E11D48',
                    fontWeight: 800,
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = `0 8px 25px ${index % 2 === 0 ? 'rgba(116,52,143,0.18)' : 'rgba(225,29,72,0.18)'}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <i className="fas fa-book-open mb-3" style={{ fontSize: '1.8rem' }}></i>
                  <div style={{ fontSize: '1.1rem' }}>{item}</div>
                </div>
              </div>
            ))}
          </div>

          <h4 className="fw-700 text-center mb-3" style={{ color: '#64267E' }}>
            <i className="fas fa-book me-2" style={{ color: '#74348F' }}></i>
            Subjects Offered
          </h4>
          <div className="row g-3 justify-content-center">
            {subjects.map((subject) => (
              <div key={subject} className="col-md-3 col-sm-6">
                <div 
                  className="rounded-4 p-3 h-100 text-center"
                  style={{ 
                    background: '#FFFFFF', 
                    border: '1px solid #C7B6DC',
                    boxShadow: '0 4px 18px rgba(100,38,126,0.05)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#74348F';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(116,52,143,0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#C7B6DC';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 18px rgba(100,38,126,0.05)';
                  }}
                >
                  <i className="fas fa-check-circle me-2" style={{ color: '#74348F' }}></i>
                  <span style={{ color: '#64267E', fontWeight: 600 }}>{subject}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ COMPETITIVE CLASSES ═══════════ */}
      <section id="competitive" className={`py-5 animate-section ${isVisible.competitive ? 'visible' : ''}`} style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="d-inline-block px-3 py-1 rounded-pill mb-3" 
              style={{ background: '#DED7EC', color: '#74348F', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px' }}>
              <i className="fas fa-trophy me-2"></i>
              COMPETITIVE CLASSES
            </span>
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Foundation and <span style={{ color: '#E11D48' }}>Competitive Preparation</span>
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '600px', margin: '0 auto' }}>
              Specialized programs to prepare students for various competitive exams
            </p>
          </div>

          <div className="row g-4">
            {competitiveClasses.map((item, index) => (
              <div key={item} className="col-md-6 col-lg-3">
                <div
                  className="rounded-4 p-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: `1px solid ${index % 2 === 0 ? '#C7B6DC' : 'rgba(225,29,72,0.22)'}`,
                    boxShadow: '0 4px 20px rgba(100,38,126,0.06)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = `0 12px 35px ${index % 2 === 0 ? 'rgba(116,52,143,0.16)' : 'rgba(225,29,72,0.16)'}`;
                    e.currentTarget.style.borderColor = index % 2 === 0 ? '#74348F' : '#E11D48';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(100,38,126,0.06)';
                    e.currentTarget.style.borderColor = index % 2 === 0 ? '#C7B6DC' : 'rgba(225,29,72,0.22)';
                  }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <span 
                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{ 
                        width: 48, 
                        height: 48, 
                        background: index % 2 === 0 ? '#DED7EC' : 'rgba(225,29,72,0.1)',
                        color: index % 2 === 0 ? '#74348F' : '#E11D48',
                        fontSize: '1.2rem'
                      }}
                    >
                      <i className={index % 2 === 0 ? 'fas fa-graduation-cap' : 'fas fa-award'}></i>
                    </span>
                    <div>
                      <strong style={{ color: '#64267E', fontSize: '0.95rem' }}>{item}</strong>
                      <div style={{ fontSize: '0.75rem', color: '#9E95AD' }}>
                        {index % 2 === 0 ? 'Foundation & Scholarship' : 'Competitive & Board'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURES ═══════════ */}
      <section id="features" className={`py-5 animate-section ${isVisible.features ? 'visible' : ''}`} style={{ background: 'rgba(222,215,236,0.32)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="d-inline-block px-3 py-1 rounded-pill mb-3" 
              style={{ background: 'rgba(225,29,72,0.1)', color: '#E11D48', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px' }}>
              <i className="fas fa-star me-2"></i>
              WHY ZENITH ACADEMY
            </span>
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              What Makes Us <span style={{ color: '#74348F' }}>Different</span>
            </h2>
          </div>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div
                  className="text-center p-4 rounded-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #C7B6DC',
                    boxShadow: '0 4px 20px rgba(116,52,143,0.06)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(116,52,143,0.16)';
                    e.currentTarget.style.borderColor = '#74348F';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(116,52,143,0.06)';
                    e.currentTarget.style.borderColor = '#C7B6DC';
                  }}
                >
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, rgba(116,52,143,0.14), rgba(225,29,72,0.12))',
                      fontSize: '1.8rem',
                      color: '#74348F'
                    }}
                  >
                    <i className={`fas ${feature.icon}`}></i>
                  </div>
                  <h5 className="fw-700 mb-2" style={{ color: '#64267E' }}>
                    {feature.title}
                  </h5>
                  <p style={{ color: '#9E95AD', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ SECTION ═══════════ */}
      <section id="faq" className={`py-5 animate-section ${isVisible.faq ? 'visible' : ''}`} style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="d-inline-block px-3 py-1 rounded-pill mb-3" 
              style={{ background: '#DED7EC', color: '#74348F', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px' }}>
              <i className="fas fa-question-circle me-2"></i>
              FAQ
            </span>
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Frequently Asked <span style={{ color: '#74348F' }}>Questions</span>
            </h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="mb-3 rounded-4 overflow-hidden"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #C7B6DC',
                    boxShadow: '0 4px 20px rgba(100,38,126,0.05)'
                  }}
                >
                  <button
                    className="w-100 border-0 bg-transparent p-4 text-start d-flex align-items-center justify-content-between"
                    onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="fw-700" style={{ color: '#64267E', fontSize: '1rem' }}>
                      <span style={{ color: '#74348F', marginRight: '12px' }}>{String(index + 1).padStart(2, '0')}.</span>
                      {faq.q}
                    </span>
                    <i className={`fas fa-chevron-${activeIndex === index ? 'up' : 'down'}`} 
                      style={{ color: '#74348F', transition: 'transform 0.3s ease' }}></i>
                  </button>
                  <div
                    style={{
                      maxHeight: activeIndex === index ? '200px' : '0',
                      overflow: 'hidden',
                      transition: 'max-height 0.3s ease'
                    }}
                  >
                    <p className="px-4 pb-4 mb-0" style={{ color: '#6B2D86', opacity: 0.85, lineHeight: 1.7 }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ LOCATION & MAP ═══════════ */}
      <section id="location" className={`py-5 animate-section ${isVisible.location ? 'visible' : ''}`} style={{ background: 'rgba(222,215,236,0.32)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="d-inline-block px-3 py-1 rounded-pill mb-3" 
              style={{ background: 'rgba(225,29,72,0.1)', color: '#E11D48', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px' }}>
              <i className="fas fa-map-marker-alt me-2"></i>
              VISIT US
            </span>
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Our <span style={{ color: '#E11D48' }}>Location</span>
            </h2>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div 
                className="rounded-4 p-4 h-100"
                style={{ 
                  background: 'linear-gradient(135deg, #64267E, #6B2D86, #7C3899)',
                  color: '#FFFFFF',
                  boxShadow: '0 8px 32px rgba(100,38,126,0.24)'
                }}
              >
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div 
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(255,255,255,0.14)',
                      fontSize: '1.5rem'
                    }}
                  >
                    <i className="fas fa-location-dot" style={{ color: '#FDE047' }}></i>
                  </div>
                  <div>
                    <h4 className="h5 fw-800 mb-0" style={{ color: '#FFFFFF' }}>Zenith Academy</h4>
                    <span style={{ color: '#FDE047', fontSize: '0.85rem', fontWeight: 600 }}>Coaching Centre</span>
                  </div>
                </div>
                
                <div style={{ color: '#DED7EC', lineHeight: 1.8 }}>
                  <p className="mb-3">
                    <i className="fas fa-map-pin me-2" style={{ color: '#FDE047' }}></i>
                    Markan Chouck, Pachdahi Road,<br />
                    Muzaffarpur, Bihar
                  </p>
                  <p className="mb-3">
                    <i className="fas fa-phone me-2" style={{ color: '#FDE047' }}></i>
                    +92 300 1234567
                  </p>
                  <p className="mb-3">
                    <i className="fas fa-envelope me-2" style={{ color: '#FDE047' }}></i>
                    info@zenithacademy.com
                  </p>
                  <p className="mb-0" style={{ color: '#FDE047', fontWeight: 700 }}>
                    <i className="fas fa-clock me-2" style={{ color: '#FDE047' }}></i>
                    Mon-Sat: 7:00 AM - 8:00 PM
                  </p>
                </div>

                <Link 
                  to={`/new_addmission_${new Date().getFullYear()}`} 
                  className="btn w-100 rounded-pill fw-bold mt-4"
                  style={{
                    background: 'linear-gradient(135deg, #E11D48, #74348F)',
                    color: '#FFFFFF',
                    transition: 'all 0.3s ease',
                    border: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(225,29,72,0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <i className="fas fa-phone me-2"></i>
                  Contact for Admission
                </Link>
              </div>
            </div>
            <div className="col-lg-8">
              <div 
                className="rounded-4 overflow-hidden h-100"
                style={{ 
                  minHeight: 400, 
                  border: '1px solid #C7B6DC',
                  boxShadow: '0 8px 32px rgba(100,38,126,0.08)'
                }}
              >
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 400 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Zenith Academy Coaching Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA SECTION ═══════════ */}
      <section 
        className="py-5 position-relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #64267E, #74348F, #7C3899, #E11D48)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 15s ease infinite'
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h2 className="display-5 fw-800 mb-3" style={{ color: '#FFFFFF' }}>
                Ready to Start Your <span style={{ color: '#FDE047' }}>Coaching Journey</span>?
              </h2>
              <p style={{ color: '#DED7EC', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 30px' }}>
                Join thousands of successful students who have achieved their academic goals with Zenith Academy
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link 
                  to={`/new_addmission_${new Date().getFullYear()}`} 
                  className="btn rounded-pill px-5 py-3 fw-bold"
                  style={{
                    background: '#FFFFFF',
                    color: '#74348F',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.2)';
                  }}
                >
                  <i className="fas fa-graduation-cap me-2"></i>
                  Enroll Now
                </Link>
                <Link 
                  to="/courses" 
                  className="btn rounded-pill px-5 py-3 fw-bold"
                  style={{
                    background: 'rgba(255,255,255,0.16)',
                    color: '#FFFFFF',
                    border: '2px solid #C7B6DC',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.26)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.16)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <i className="fas fa-book me-2"></i>
                  Explore Courses
                </Link>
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

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-section {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .fw-800 { font-weight: 800; }
        .fw-700 { font-weight: 700; }

        @media (max-width: 768px) {
          .display-5 { font-size: 2rem; }
          h1 { font-size: 2.5rem !important; }
        }
      `}</style>
    </main>
  );
}