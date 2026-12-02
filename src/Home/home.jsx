import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import coursesData from '../data/courses.json';

const testimonialCount = 3;

const HomePage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  // Intersection Observer for scroll reveal animations
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');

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
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Testimonial Carousel Auto-Advance
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialCount);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { number: '550+', label: 'Students Trained', icon: 'fa-user-graduate', accent: '#74348F' },
    { number: '25+', label: 'Professional Courses', icon: 'fa-book-open', accent: '#E11D48' },
    { number: '95%', label: 'Success Rate', icon: 'fa-trophy', accent: '#7C3899' },
    { number: '10+', label: 'Expert Trainers', icon: 'fa-chalkboard-teacher', accent: '#64267E' },
  ];

  const features = [
    {
      icon: 'fa-bullseye',
      title: 'Academic Coaching',
      description: 'Expert guidance for academic excellence with personalized learning strategies and comprehensive exam preparation.',
      accent: '#74348F'
    },
    {
      icon: 'fa-laptop-code',
      title: 'Computer Education',
      description: 'Industry-relevant computer training from basic to advanced levels with hands-on practical experience.',
      accent: '#E11D48'
    },
    {
      icon: 'fa-handshake',
      title: 'Career Consultancy',
      description: 'Professional career guidance including resume building, interview preparation, and placement support.',
      accent: '#7C3899'
    },
    {
      icon: 'fa-user-tie',
      title: 'Personalized Mentorship',
      description: 'One-on-one mentoring sessions tailored to individual student needs and career aspirations.',
      accent: '#64267E'
    }
  ];

  const courses = coursesData;

  const consultancyServices = [
    { icon: 'fa-compass', title: 'Career Guidance', desc: 'Personalized career planning and goal setting' },
    { icon: 'fa-file-alt', title: 'Resume Building', desc: 'Professional resume writing and optimization' },
    { icon: 'fa-microphone', title: 'Interview Preparation', desc: 'Mock interviews and confidence building' },
    { icon: 'fa-university', title: 'Admission Counseling', desc: 'University and college admission guidance' },
    { icon: 'fa-chart-line', title: 'Skill Assessment', desc: 'Comprehensive skill evaluation and analysis' },
    { icon: 'fa-briefcase', title: 'Placement Support', desc: 'Job placement assistance and networking' },
  ];

  const testimonials = [
    {
      name: 'Aisha Khan',
      course: 'Web Development',
      text: 'Zenith Academy transformed my career. The practical training and expert guidance helped me land my dream job as a web developer.',
      rating: 5,
      image: 'fa-user-circle'
    },
    {
      name: 'Muhammad Ali',
      course: 'DCA',
      text: 'The computer training at Zenith is outstanding. I gained confidence in using technology and secured a great position in a multinational company.',
      rating: 5,
      image: 'fa-user-circle'
    },
    {
      name: 'Sara Ahmed',
      course: 'Career Consultancy',
      text: 'The career counseling services were exceptional. They guided me through every step of my professional journey and helped me achieve my goals.',
      rating: 5,
      image: 'fa-user-circle'
    }
  ];

  const journeySteps = [
    { step: 'Learn', icon: 'fa-book', description: 'Acquire knowledge and skills' },
    { step: 'Practice', icon: 'fa-pencil-alt', description: 'Hands-on practical training' },
    { step: 'Certification', icon: 'fa-certificate', description: 'Earn industry-recognized credentials' },
    { step: 'Projects', icon: 'fa-rocket', description: 'Build real-world portfolio' },
    { step: 'Internship', icon: 'fa-briefcase', description: 'Gain professional experience' },
    { step: 'Career Success', icon: 'fa-trophy', description: 'Achieve your professional goals' },
  ];

  return (
    <div style={{ fontFamily: "'Ek Mukta', 'Segoe UI', system-ui, sans-serif", background: '#FFFFFF', color: '#64267E' }}>
      
      {/* ═══════════ MARQUEE ANNOUNCEMENT BAR ═══════════ */}
      <div 
        className="py-2 overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, #64267E, #74348F, #7C3899, #E11D48)',
          backgroundSize: '300% 100%',
          animation: 'gradientShift 10s ease infinite',
          borderBottom: '1px solid rgba(199,182,220,0.3)'
        }}
      >
        <div className="container">
          <marquee 
            behavior="scroll" 
            direction="left" 
            scrollamount="4"
            style={{ color: '#FFFFFF', fontSize: '0.88rem', fontWeight: 600 }}
          >
            <i className="fas fa-bullhorn me-2" style={{ color: '#FDE047' }}></i>
            New Batch Starting Soon! Enroll Now for Upcoming Session
            <span className="mx-4" style={{ color: '#C7B6DC' }}>•</span>
            <i className="fas fa-graduation-cap me-2" style={{ color: '#FDE047' }}></i>
            Special Discount for Early Admissions - Limited Seats Available
            <span className="mx-4" style={{ color: '#C7B6DC' }}>•</span>
            <i className="fas fa-laptop-code me-2" style={{ color: '#FDE047' }}></i>
            Free Career Counseling Session Every Saturday
            <span className="mx-4" style={{ color: '#C7B6DC' }}>•</span>
            <i className="fas fa-trophy me-2" style={{ color: '#FDE047' }}></i>
            95% Success Rate - Join Our Success Stories
            <span className="mx-4" style={{ color: '#C7B6DC' }}>•</span>
            <i className="fas fa-certificate me-2" style={{ color: '#FDE047' }}></i>
            Industry-Recognized Certifications
          </marquee>
        </div>
      </div>

      {/* ═══════════ HERO SECTION (CLEAN WHITE THEME + HOME_TOP.PNG) ═══════════ */}
      <section 
        className="position-relative overflow-hidden"
        style={{
          background: '#FFFFFF',
          padding: '48px 0 64px',
          borderBottom: '1px solid #DED7EC'
        }}
      >
        {/* Subtle Soft Lilac Ambient Accent Shapes */}
        <div
          style={{
            position: 'absolute',
            top: '-120px',
            right: '-80px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(222,215,236,0.55) 0%, rgba(255,255,255,0) 70%)',
            pointerEvents: 'none'
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-140px',
            left: '-100px',
            width: '380px',
            height: '380px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(199,182,220,0.32) 0%, rgba(255,255,255,0) 70%)',
            pointerEvents: 'none'
          }}
        />

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5">
            {/* Left Side: Cleanly Arranged Typography & CTAs */}
            <div className="col-lg-6">
              <div className="hero-text-block">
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
                  <i className="fas fa-star" style={{ color: '#E11D48' }}></i>
                  <span>Welcome to Zenith Computer Academy</span>
                </span>
                
                <h1 
                  className="fw-800 mb-3"
                  style={{
                    fontSize: 'clamp(2.35rem, 4.4vw, 3.65rem)',
                    lineHeight: 1.12,
                    letterSpacing: '-0.02em',
                    color: '#64267E'
                  }}
                >
                  Reach Your{' '}
                  <span style={{
                    background: 'linear-gradient(130deg, #74348F, #7C3899)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Zenith.
                  </span>
                  <br />
                  <span style={{
                    background: 'linear-gradient(130deg, #E11D48, #74348F)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}>
                    Build Your Future.
                  </span>
                </h1>

                <p className="mb-4" style={{ color: '#6B2D86', opacity: 0.85, fontSize: '1.08rem', lineHeight: 1.72, maxWidth: '530px' }}>
                  Expert Coaching, Professional Computer Training, and Career Consultancy designed to help students achieve academic excellence, practical digital skills, and long-term career success.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-4">
                  <Link 
                    to="/courses" 
                    className="btn rounded-pill px-4 py-3 fw-bold zenith-btn-primary"
                    style={{
                      background: 'linear-gradient(135deg, #74348F, #64267E)',
                      color: '#FFFFFF',
                      boxShadow: '0 8px 24px rgba(116,52,143,0.28)',
                      border: 'none',
                      fontSize: '0.95rem'
                    }}
                  >
                    <i className="fas fa-graduation-cap me-2"></i>
                    Explore Courses
                  </Link>
                  <Link 
                    to="/admission" 
                    className="btn rounded-pill px-4 py-3 fw-bold zenith-btn-rose"
                    style={{
                      background: '#FFFFFF',
                      color: '#E11D48',
                      border: '2px solid #E11D48',
                      fontSize: '0.95rem'
                    }}
                  >
                    <i className="fas fa-headset me-2"></i>
                    Free Consultation
                  </Link>
                </div>

                {/* Clean Highlight Strip */}
                <div className="row g-2 pt-2" style={{ maxWidth: '520px' }}>
                  {[
                    '550+ Students Trained',
                    '25+ Professional Courses',
                    'Expert Faculty Mentors',
                    'Career Guidance Support'
                  ].map((item, i) => (
                    <div key={i} className="col-sm-6">
                      <div
                        className="d-flex align-items-center gap-2 px-3 py-2 rounded-3"
                        style={{
                          background: 'rgba(222,215,236,0.35)',
                          border: '1px solid rgba(199,182,220,0.6)'
                        }}
                      >
                        <i className="fas fa-check-circle flex-shrink-0" style={{ color: i % 2 === 0 ? '#74348F' : '#E11D48', fontSize: '0.95rem' }}></i>
                        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#64267E' }}>{item}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - home_top.png */}
            <div className="col-lg-6 text-center">
              <img
                src="/home_top.png"
                alt="Student learning digital skills and creative software at Zenith Computer Academy"
                className="img-fluid"
                style={{
                  maxWidth: '500px',
                  width: '100%',
                  maxHeight: '480px',
                  objectFit: 'contain'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ QUICK STATISTICS ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div 
                  className="animate-on-scroll zenith-card text-center p-4 rounded-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DED7EC',
                    borderTop: `4px solid ${stat.accent}`,
                    boxShadow: '0 6px 24px rgba(100,38,126,0.06)'
                  }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: '62px',
                      height: '62px',
                      background: '#DED7EC',
                      color: stat.accent,
                      fontSize: '1.65rem'
                    }}
                  >
                    <i className={`fas ${stat.icon}`}></i>
                  </div>
                  <div style={{ fontSize: '2.1rem', fontWeight: 800, color: '#64267E', lineHeight: 1.1 }}>
                    {stat.number}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#9E95AD', fontWeight: 600, marginTop: '4px' }}>
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ MISSION & VISION ═══════════ */}
      <section className="py-5" style={{ background: 'rgba(222,215,236,0.38)', borderTop: '1px solid #DED7EC', borderBottom: '1px solid #DED7EC' }}>
        <div className="container py-2">
          <div className="row g-4">
            <div className="col-md-6">
              <div 
                className="animate-on-scroll zenith-card p-4 p-md-5 rounded-4 h-100 d-flex flex-column"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #C7B6DC',
                  borderTop: '4px solid #74348F',
                  boxShadow: '0 10px 30px rgba(100,38,126,0.07)'
                }}
              >
                <div>
                  <span 
                    className="d-inline-block px-3 py-1 rounded-pill mb-3"
                    style={{
                      background: '#DED7EC',
                      color: '#74348F',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      letterSpacing: '1px'
                    }}
                  >
                    <i className="fas fa-bullseye me-1"></i> OUR MISSION
                  </span>
                  <h2 className="fw-800 mb-3" style={{ color: '#64267E' }}>
                    Empowering Students for Success
                  </h2>
                  <p style={{ color: '#6B2D86', opacity: 0.85, lineHeight: 1.78 }}>
                    At Zenith Academy, our mission is to empower students with quality education, practical skills, and career-focused guidance that prepare them for success in an ever-evolving world.
                  </p>
                  <p style={{ color: '#6B2D86', opacity: 0.85, lineHeight: 1.78 }}>
                    We are committed to creating a learning environment where academic excellence, technological proficiency, and personal growth go hand in hand through innovative teaching, expert mentorship, and real-world training.
                  </p>
                </div>
                <div 
                  className="mt-auto p-3 rounded-3"
                  style={{
                    background: 'rgba(225,29,72,0.06)',
                    borderLeft: '4px solid #E11D48'
                  }}
                >
                  <p className="fst-italic fw-semibold mb-0" style={{ color: '#E11D48' }}>
                    <i className="fas fa-quote-left me-2"></i>
                    "Success Has No End Point."
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div 
                className="animate-on-scroll zenith-card p-4 p-md-5 rounded-4 h-100 d-flex flex-column"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #C7B6DC',
                  borderTop: '4px solid #E11D48',
                  boxShadow: '0 10px 30px rgba(100,38,126,0.07)'
                }}
              >
                <div>
                  <span 
                    className="d-inline-block px-3 py-1 rounded-pill mb-3"
                    style={{
                      background: 'rgba(225,29,72,0.1)',
                      color: '#E11D48',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      letterSpacing: '1px'
                    }}
                  >
                    <i className="fas fa-eye me-1"></i> OUR VISION
                  </span>
                  <h2 className="fw-800 mb-3" style={{ color: '#64267E' }}>
                    Leading Center of Excellence
                  </h2>
                  <p style={{ color: '#6B2D86', opacity: 0.85, lineHeight: 1.78 }}>
                    Our vision is to become a leading center of educational excellence, digital learning, and career development, recognized for transforming aspirations into achievements.
                  </p>
                  <p style={{ color: '#6B2D86', opacity: 0.85, lineHeight: 1.78 }}>
                    We envision a future where every student, regardless of background, has access to high-quality education, advanced technological skills, and professional guidance that enable them to reach their highest potential.
                  </p>
                </div>
                <div 
                  className="mt-auto p-3 rounded-3"
                  style={{
                    background: 'rgba(116,52,143,0.08)',
                    borderLeft: '4px solid #74348F'
                  }}
                >
                  <p className="fst-italic fw-semibold mb-0" style={{ color: '#74348F' }}>
                    <i className="fas fa-quote-left me-2"></i>
                    "From Learning to Leadership"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CONSULTANCY SERVICES ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container py-2">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-3 py-1 rounded-pill mb-3"
              style={{
                background: 'rgba(225,29,72,0.1)',
                color: '#E11D48',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '1px'
              }}
            >
              <i className="fas fa-handshake me-1"></i> CONSULTANCY SERVICES
            </span>
            <h2 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              Career <span style={{ color: '#E11D48' }}>Consultancy</span> Services
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '580px', margin: '0 auto' }}>
              Professional guidance tailored for every stage of your academic and career growth
            </p>
          </div>

          <div className="row g-4">
            {consultancyServices.map((service, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div 
                  className="animate-on-scroll zenith-card text-center p-4 rounded-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DED7EC',
                    boxShadow: '0 6px 24px rgba(100,38,126,0.05)'
                  }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: '64px',
                      height: '64px',
                      background: index % 2 === 0 ? '#DED7EC' : 'rgba(225,29,72,0.1)',
                      color: index % 2 === 0 ? '#74348F' : '#E11D48',
                      fontSize: '1.65rem'
                    }}
                  >
                    <i className={`fas ${service.icon}`}></i>
                  </div>
                  <h5 className="fw-700 mb-2" style={{ color: '#64267E' }}>
                    {service.title}
                  </h5>
                  <p style={{ color: '#9E95AD', fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE US ═══════════ */}
      <section className="py-5" style={{ background: 'rgba(222,215,236,0.32)', borderTop: '1px solid #DED7EC', borderBottom: '1px solid #DED7EC' }}>
        <div className="container py-2">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-3 py-1 rounded-pill mb-3"
              style={{
                background: '#DED7EC',
                color: '#74348F',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '1px'
              }}
            >
              <i className="fas fa-question-circle me-1"></i> WHY CHOOSE US
            </span>
            <h2 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              Why Choose <span style={{ color: '#74348F' }}>Zenith Academy</span>
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '580px', margin: '0 auto' }}>
              Comprehensive education, practical training, and career development under one roof
            </p>
          </div>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div 
                  className="animate-on-scroll zenith-card text-center p-4 rounded-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #C7B6DC',
                    boxShadow: '0 6px 24px rgba(116,52,143,0.06)'
                  }}
                >
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: '68px',
                      height: '68px',
                      background: 'linear-gradient(135deg, rgba(116,52,143,0.14), rgba(225,29,72,0.12))',
                      fontSize: '1.85rem'
                    }}
                  >
                    <i className={`fas ${feature.icon}`} style={{ color: feature.accent }}></i>
                  </div>
                  <h5 className="fw-700 mb-2" style={{ color: '#64267E' }}>
                    {feature.title}
                  </h5>
                  <p style={{ color: '#9E95AD', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ POPULAR COURSES ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container py-2">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-3 py-1 rounded-pill mb-3"
              style={{
                background: 'rgba(225,29,72,0.1)',
                color: '#E11D48',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '1px'
              }}
            >
              <i className="fas fa-book me-1"></i> POPULAR COURSES
            </span>
            <h2 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              Our <span style={{ color: '#E11D48' }}>Popular Programs</span>
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '580px', margin: '0 auto' }}>
              Industry-relevant courses designed for practical skills and career success
            </p>
          </div>

          <div className="row g-4">
            {courses.slice(0, 4).map((course, index) => (
              <div key={index} className="col-sm-6 col-lg-3">
                <div 
                  className="animate-on-scroll zenith-card rounded-4 overflow-hidden h-100 d-flex flex-column"
                  style={{
                    background: '#FFFFFF',
                    boxShadow: '0 8px 26px rgba(100,38,126,0.07)',
                    border: '1px solid #DED7EC'
                  }}
                >
                  <div 
                    className="text-center p-4"
                    style={{
                      background: `linear-gradient(135deg, ${course.color}16, #DED7EC55)`,
                      borderBottom: `3px solid ${course.color}`
                    }}
                  >
                    <i className={`fas ${course.icon}`} style={{ fontSize: '3.1rem', color: course.color }}></i>
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h5 className="fw-700 mb-1" style={{ color: '#64267E' }}>
                      {course.title}
                    </h5>
                    <p style={{ color: '#9E95AD', fontSize: '0.82rem', lineHeight: 1.5, marginBottom: '12px' }}>
                      {course.fullTitle}
                    </p>
                    <div className="d-flex align-items-center gap-2 mb-3 mt-auto">
                      <span className="rounded-pill px-3 py-1" style={{ background: '#DED7EC', color: '#74348F', fontSize: '0.78rem', fontWeight: 700 }}>
                        <i className="fas fa-clock me-1"></i>{course.duration}
                      </span>
                    </div>
                    <button 
                      className="btn w-100 rounded-pill fw-semibold zenith-btn-primary"
                      style={{
                        background: `linear-gradient(135deg, ${course.color}, #7C3899)`,
                        color: '#FFFFFF',
                        fontSize: '0.86rem',
                        border: 'none',
                        padding: '10px 16px'
                      }}
                      onClick={() => navigate(`/courses/${course.id}/${year}/zenithacademy`)}
                    >
                      <i className="fas fa-info-circle me-1"></i> View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button
              className="btn rounded-pill px-5 py-3 fw-bold zenith-btn-primary"
              style={{
                background: 'linear-gradient(135deg, #74348F, #64267E)',
                color: '#FFFFFF',
                boxShadow: '0 8px 28px rgba(116,52,143,0.28)',
                border: 'none'
              }}
              onClick={() => navigate('/courses')}
            >
              View All Courses <i className="fas fa-arrow-right ms-2"></i>
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════ LEARNING JOURNEY ═══════════ */}
      <section className="py-5" style={{ background: 'rgba(222,215,236,0.32)', borderTop: '1px solid #DED7EC', borderBottom: '1px solid #DED7EC' }}>
        <div className="container py-2">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-3 py-1 rounded-pill mb-3"
              style={{
                background: '#DED7EC',
                color: '#74348F',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '1px'
              }}
            >
              <i className="fas fa-route me-1"></i> YOUR JOURNEY
            </span>
            <h2 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              Learning <span style={{ color: '#74348F' }}>Journey</span> to Success
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '560px', margin: '0 auto' }}>
              A structured step-by-step pathway from fundamentals to career achievement
            </p>
          </div>

          <div className="position-relative py-3">
            {/* Connecting Line (desktop only) */}
            <div 
              className="position-absolute start-50 translate-middle-x d-none d-md-block"
              style={{
                top: 0,
                bottom: 0,
                width: '4px',
                background: 'linear-gradient(180deg, #74348F, #E11D48)',
                borderRadius: '2px',
                opacity: 0.25
              }}
            />

            <div className="row g-4">
              {journeySteps.map((step, index) => (
                <div key={index} className="col-12">
                  <div 
                    className={`animate-on-scroll row g-3 align-items-center ${index % 2 === 0 ? '' : 'flex-md-row-reverse'}`}
                  >
                    <div className="col-10 col-md-5">
                      <div 
                        className="zenith-card p-4 rounded-4"
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #C7B6DC',
                          boxShadow: '0 6px 22px rgba(116,52,143,0.06)'
                        }}
                      >
                        <div className="d-flex align-items-center gap-3">
                          <div 
                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                            style={{
                              width: '50px',
                              height: '50px',
                              background: index % 2 === 0 
                                ? 'linear-gradient(135deg, #74348F, #64267E)' 
                                : 'linear-gradient(135deg, #E11D48, #74348F)',
                              color: '#FFFFFF',
                              fontSize: '1.35rem'
                            }}
                          >
                            <i className={`fas ${step.icon}`}></i>
                          </div>
                          <div>
                            <h5 className="fw-700 mb-1" style={{ color: '#64267E' }}>
                              {step.step}
                            </h5>
                            <p style={{ color: '#9E95AD', fontSize: '0.9rem', margin: 0 }}>
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-2 col-md-2 text-center">
                      <div 
                        className="d-inline-flex align-items-center justify-content-center rounded-circle"
                        style={{
                          width: '40px',
                          height: '40px',
                          background: index % 2 === 0 ? '#74348F' : '#E11D48',
                          color: '#FFFFFF',
                          fontWeight: 800,
                          boxShadow: '0 4px 12px rgba(100,38,126,0.2)'
                        }}
                      >
                        {index + 1}
                      </div>
                    </div>
                    <div className="col-md-5 d-none d-md-block" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container py-2">
          <div className="text-center mb-5">
            <span 
              className="d-inline-block px-3 py-1 rounded-pill mb-3"
              style={{
                background: '#DED7EC',
                color: '#74348F',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '1px'
              }}
            >
              <i className="fas fa-star me-1" style={{ color: '#E11D48' }}></i> TESTIMONIALS
            </span>
            <h2 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              Student <span style={{ color: '#74348F' }}>Success Stories</span>
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '520px', margin: '0 auto' }}>
              Hear directly from learners who built their skills and careers at Zenith
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="position-relative">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="p-4 p-md-5 rounded-4 text-center"
                    style={{
                      display: activeIndex === index ? 'block' : 'none',
                      background: '#FFFFFF',
                      border: '1.5px solid #C7B6DC',
                      boxShadow: '0 14px 40px rgba(100,38,126,0.09)'
                    }}
                  >
                    <div 
                      className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{
                        width: '76px',
                        height: '76px',
                        background: '#DED7EC',
                        fontSize: '2.75rem'
                      }}
                    >
                      <i className={`fas ${testimonial.image}`} style={{ color: '#74348F' }}></i>
                    </div>
                    <div className="mb-3">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star mx-1" style={{ color: i < testimonial.rating ? '#FDE047' : '#DED7EC', fontSize: '1.15rem', WebkitTextStroke: '0.6px #74348F' }}></i>
                      ))}
                    </div>
                    <p className="fs-5 fst-italic mb-4" style={{ color: '#64267E', opacity: 0.88, lineHeight: 1.75 }}>
                      "{testimonial.text}"
                    </p>
                    <h6 className="fw-700 mb-0" style={{ color: '#64267E' }}>
                      {testimonial.name}
                    </h6>
                    <small style={{ color: '#9E95AD', fontWeight: 600 }}>{testimonial.course}</small>
                  </div>
                ))}

                {/* Carousel Dots */}
                <div className="d-flex justify-content-center gap-2 mt-4">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      aria-label={`View testimonial ${index + 1}`}
                      className="border-0 rounded-pill"
                      style={{
                        width: index === activeIndex ? '30px' : '10px',
                        height: '10px',
                        background: index === activeIndex 
                          ? 'linear-gradient(135deg, #74348F, #E11D48)' 
                          : '#C7B6DC',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                      }}
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ GLOBAL STYLES ═══════════ */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-on-scroll {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.65s cubic-bezier(0.4, 0, 0.2, 1), transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-on-scroll.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .zenith-card {
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }

        .zenith-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(100, 38, 126, 0.14) !important;
          border-color: #74348F !important;
        }

        .zenith-btn-primary {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .zenith-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(116, 52, 143, 0.36) !important;
        }

        .zenith-btn-rose {
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
        }

        .zenith-btn-rose:hover {
          background: #E11D48 !important;
          color: #FFFFFF !important;
          transform: translateY(-2px);
        }

        .fw-800 { font-weight: 800; }
        .fw-700 { font-weight: 700; }
        .fw-600 { font-weight: 600; }

        marquee {
          padding: 4px 0;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
