import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const ImageWithLoader = ({ src, alt, className, style }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className="image-container" style={{ position: 'relative', minHeight: '200px', background: '#DED7EC', borderRadius: '8px', overflow: 'hidden' }}>
      {loading && !error && (
        <div className="d-flex justify-content-center align-items-center h-100" style={{ minHeight: '200px' }}>
          <div className="spinner-border" style={{ color: '#74348F' }} role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      {error && (
         <div className="d-flex flex-column justify-content-center align-items-center h-100" style={{ minHeight: '200px', color: '#9E95AD' }}>
            <i className="fas fa-exclamation-triangle fa-2x mb-2"></i>
            <span>Image not found</span>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={className}
        style={{ ...style, display: loading || error ? 'none' : 'block' }}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </div>
  );
};

const courses = [
    {
        category: 'Basic & Foundation',
        icon: 'fa-mouse-pointer',
        color: '#74348F',
        description: 'Essential skills for beginners to navigate the digital world confidently.',
        topics: ['Computer Fundamentals', 'Operating System (Windows)', 'Microsoft Office Suite (Word, Excel, PowerPoint)', 'Internet, Email & Digital Literacy']
    },
    {
        category: 'Programming Languages',
        icon: 'fa-code',
        color: '#E11D48',
        description: 'Build a strong foundation in logic and problem-solving with popular programming languages.',
        topics: ['C & C++', 'Core Java', 'Python Programming', 'JavaScript']
    },
    {
        category: 'Web Development',
        icon: 'fa-globe',
        color: '#7C3899',
        description: 'Learn to build modern, responsive websites and web applications from scratch.',
        topics: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React.js', 'Node.js & Express.js', 'PHP with MySQL']
    },
    {
        category: 'Accounting & Finance',
        icon: 'fa-calculator',
        color: '#E11D48',
        description: 'Master industry-standard accounting software for a career in finance.',
        topics: ['Tally Prime with GST', 'Advanced Excel for Finance', 'Busy Accounting Software']
    },
    {
        category: 'Design & Publishing',
        icon: 'fa-palette',
        color: '#74348F',
        description: 'Unleash your creativity with professional design and desktop publishing tools.',
        topics: ['Desktop Publishing (DTP)', 'Adobe Photoshop', 'CorelDRAW', 'Adobe InDesign']
    },
    {
        category: 'Advanced Topics',
        icon: 'fa-brain',
        color: '#64267E',
        description: 'Dive deeper into specialized fields of computer science for advanced career opportunities.',
        topics: ['Data Structures & Algorithms', 'Database Management (SQL & MySQL)', 'Computer Networking Basics']
    }
];

const features = [
  {
    icon: 'fa-chalkboard-teacher',
    title: 'Expert Instructors',
    desc: 'Learn from industry professionals led by our director, Dr. Nikhil Ranjan.'
  },
  {
    icon: 'fa-laptop-code',
    title: 'Hands-On Projects',
    desc: 'Apply your knowledge with real-world projects to build a strong portfolio.'
  },
  {
    icon: 'fa-certificate',
    title: 'Certification',
    desc: 'Receive a recognized certificate upon successful course completion.'
  },
  {
    icon: 'fa-users',
    title: 'Career Support',
    desc: 'Get guidance on resume building, interview preparation, and job placements.'
  }
];

const faqs = [
  {
    q: 'Who is this computer course for?',
    a: 'Our courses are designed for everyone, from absolute beginners and students to professionals looking to upskill. We have a structured path for every learning goal.'
  },
  {
    q: 'Do I need my own laptop?',
    a: 'While having your own laptop is beneficial for practice, it is not mandatory. Our labs are fully equipped with modern computers for every student.'
  },
  {
    q: 'What is the duration of the courses?',
    a: 'Course durations vary from 1 month for basic courses to 6-12 months for advanced diploma programs. We offer flexible batch timings.'
  },
  {
    q: 'Will I get a job after completing a course?',
    a: 'We provide dedicated placement assistance, including resume building and interview preparation, to help you secure a job. Your success also depends on your dedication and performance.'
  }
];

const classroomImages = [
    '/assets/class1.png',
    '/assets/class_2.png',
    '/assets/class_3.png',
    '/assets/class_4.png',
    '/assets/class_5.png',
    '/assets/image_that_does_not_exist.jpg' // Example for error handling
];

export default function Computerclass() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
            observer.unobserve(entry.target);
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
          background: 'linear-gradient(135deg, #FFFFFF 0%, #DED7EC 100%)',
          padding: '80px 0',
          borderBottom: '1px solid #C7B6DC'
        }}
      >
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5">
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
                <i className="fas fa-laptop me-2"></i>
                ZENITH COMPUTER EDUCATION
              </span>
              <h1 className="fw-800 mb-3" style={{ color: '#64267E', lineHeight: 1.15, fontSize: '3.2rem' }}>
                Master the Digital World with <span style={{ color: '#74348F' }}>Expert-Led Training</span>
              </h1>
              <p style={{ color: '#64267E', opacity: 0.85, fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 680 }}>
                From basic computer literacy to advanced programming and web development, our courses are designed to equip you with the skills for tomorrow's challenges.
              </p>
              <div className="d-flex gap-3 mt-4">
                <Link to="/courses" className="btn rounded-pill px-5 py-3 fw-bold"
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
                  <i className="fas fa-book-open me-2"></i>
                  Explore Courses
                </Link>
              </div>
            </div>
            <div className="col-lg-5 text-center">
                <img src="/assets/class1.png" alt="Computer training" className="img-fluid rounded-4" style={{boxShadow: '0 12px 40px rgba(100,38,126,0.2)', border: '2px solid #FFFFFF'}}/>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ COURSES OFFERED ═══════════ */}
      <section id="courses" className={`py-5 animate-section ${isVisible.courses ? 'visible' : ''}`} style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="d-inline-block px-3 py-1 rounded-pill mb-3" 
              style={{ background: 'rgba(225,29,72,0.1)', color: '#E11D48', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '1px' }}>
              <i className="fas fa-graduation-cap me-2"></i>
              OUR CURRICULUM
            </span>
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Courses from Basic to Advanced
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '700px', margin: '0 auto' }}>
              We offer a wide range of courses tailored to meet the needs of every student, whether you're starting fresh or aiming to become a tech professional.
            </p>
          </div>

          <div className="row g-4">
            {courses.map((course, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="p-4 rounded-4 h-100" style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', boxShadow: '0 6px 24px rgba(100,38,126,0.06)' }}>
                  <div className="d-flex align-items-center mb-3">
                    <div className="me-3" style={{ fontSize: '2rem', color: course.color }}><i className={`fas ${course.icon}`}></i></div>
                    <h4 className="fw-700 mb-0" style={{ color: '#64267E' }}>{course.category}</h4>
                  </div>
                  <p style={{ color: '#9E95AD', fontSize: '0.9rem' }}>{course.description}</p>
                  <ul className="list-unstyled">
                    {course.topics.map((topic, i) => (
                      <li key={i} className="mb-2 d-flex align-items-start">
                        <i className="fas fa-check-circle me-2 mt-1" style={{ color: course.color, opacity: 0.9 }}></i>
                        <span style={{ color: '#64267E', fontWeight: 500 }}>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ DIRECTOR'S MESSAGE ═══════════ */}
      <section id="director" className={`py-5 animate-section ${isVisible.director ? 'visible' : ''}`} style={{ background: 'linear-gradient(135deg, #DED7EC, #FFFFFF)' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto">
              <div className="text-center p-5 rounded-4" style={{background: '#FFFFFF', border: '1px solid #C7B6DC', boxShadow: '0 12px 36px rgba(100,38,126,0.08)'}}>
                <h2 className="fw-800 mb-4" style={{ color: '#64267E' }}>
                  Meet Our Director
                </h2>
                <img src="/assets/Nikhil_sir.jpg" alt="Dr. Nikhil Ranjan" className="rounded-circle mb-3" style={{width: '120px', height: '120px', objectFit: 'cover', border: '4px solid #74348F'}}/>
                <h4 className="fw-700" style={{color: '#E11D48'}}>Dr. Nikhil Ranjan</h4>
                <p className="fst-italic" style={{ color: '#64267E', opacity: 0.85, maxWidth: '600px', margin: '1rem auto' }}>
                  "Our mission at Zenith is to empower every individual with the digital skills necessary to thrive in the modern world. We are committed to providing quality education that is both accessible and impactful."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CLASSROOM GALLERY ═══════════ */}
      <section id="gallery" className={`py-5 animate-section ${isVisible.gallery ? 'visible' : ''}`} style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Our Learning Environment
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: '600px', margin: '0 auto' }}>
              A glimpse into our modern, well-equipped classrooms designed for interactive and effective learning.
            </p>
          </div>
          <div className="row g-4">
            {classroomImages.map((img, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <ImageWithLoader
                  src={img}
                  alt={`Classroom view ${index + 1}`}
                  className="img-fluid rounded-3"
                  style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY CHOOSE US ═══════════ */}
      <section id="features" className={`py-5 animate-section ${isVisible.features ? 'visible' : ''}`} style={{ background: 'rgba(222,215,236,0.32)' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Why Zenith Academy?
            </h2>
          </div>
          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="text-center p-4 rounded-4 h-100" style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', boxShadow: '0 6px 22px rgba(100,38,126,0.06)' }}>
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
            <h2 className="fw-800" style={{ color: '#64267E' }}>
              Frequently Asked Questions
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

      {/* ═══════════ CTA SECTION ═══════════ */}
      <section 
        className="py-5"
        style={{
          background: 'linear-gradient(135deg, #64267E, #74348F, #7C3899)',
        }}
      >
        <div className="container text-center">
          <h2 className="display-5 fw-800 mb-3" style={{ color: '#FFFFFF' }}>
            Ready to Start Your Tech Journey?
          </h2>
          <p style={{ color: '#DED7EC', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 30px' }}>
            Enroll today and take the first step towards a successful career in technology.
          </p>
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
            <i className="fas fa-phone-alt me-2"></i>
            Contact for Admission
          </Link>
        </div>
      </section>

      {/* ═══════════ ANIMATIONS & STYLES ═══════════ */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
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