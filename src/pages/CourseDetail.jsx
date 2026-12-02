import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEffect } from 'react';
import coursesData from '../data/courses.json';

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  const course = coursesData.find(c => c.id === courseId);

  useEffect(() => { window.scrollTo(0, 0); }, [courseId]);

  if (!course) {
    return (
      <>
        <div className="d-flex flex-column align-items-center justify-content-center" style={{ minHeight: '60vh', background: '#FFFFFF' }}>
          <i className="fas fa-exclamation-circle" style={{ fontSize: '4rem', color: '#E11D48', marginBottom: 16 }}></i>
          <h2 style={{ color: '#64267E' }}>Course Not Found</h2>
          <p style={{ color: '#9E95AD' }}>The course you are looking for does not exist.</p>
          <button
            className="btn rounded-pill px-5 py-2 fw-bold mt-3"
            style={{ background: 'linear-gradient(135deg,#74348F,#64267E)', color: '#FFFFFF', border: 'none' }}
            onClick={() => navigate('/')}
          >
            <i className="fas fa-arrow-left me-2"></i>Back to Home
          </button>
        </div>
      </>
    );
  }

  return (
    <>

      {/* ── HERO BANNER ── */}
      <section
        style={{
          background: `linear-gradient(135deg, #FFFFFF 0%, #DED7EC 60%, ${course.color}18 100%)`,
          borderBottom: `4px solid ${course.color}`,
          padding: '28px 0 36px',
          fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
          position: 'relative'
        }}
      >
        <div className="container">
          {/* Back Button & Breadcrumb */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <button
              onClick={() => navigate(-1)}
              className="btn rounded-pill px-4 py-2 fw-semibold"
              style={{
                background: '#FFFFFF',
                color: '#64267E',
                border: '1px solid #C7B6DC',
                boxShadow: '0 2px 10px rgba(100,38,126,0.08)',
                transition: 'all 0.3s ease',
                fontSize: '0.85rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#74348F';
                e.currentTarget.style.color = '#FFFFFF';
                e.currentTarget.style.transform = 'translateX(-5px)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(116,52,143,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.color = '#64267E';
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(100,38,126,0.08)';
              }}
            >
              <i className="fas fa-arrow-left me-2"></i>
              Back to Courses
            </button>

            <nav>
              <span
                style={{ color: '#9E95AD', fontSize: '0.85rem', cursor: 'pointer' }}
                onClick={() => navigate('/')}
              >
                <i className="fas fa-home me-1"></i>Home
              </span>
              <span style={{ color: '#9E95AD', margin: '0 8px' }}>/</span>
              <span
                style={{ color: '#9E95AD', fontSize: '0.85rem', cursor: 'pointer' }}
                onClick={() => navigate(-1)}
              >
                Courses
              </span>
              <span style={{ color: '#9E95AD', margin: '0 8px' }}>/</span>
              <span style={{ color: course.color, fontSize: '0.85rem', fontWeight: 600 }}>
                {course.title}
              </span>
            </nav>
          </div>

          <div className="row align-items-start g-4">
            <div className="col-lg-7">
              {/* Badge */}
              <span
                className="d-inline-block px-3 py-1 rounded-pill mb-2"
                style={{ background: `${course.color}18`, color: course.color, fontSize: '0.75rem', fontWeight: 700, letterSpacing: '1px' }}
              >
                <i className={`fas ${course.icon} me-2`}></i>{course.level}
              </span>

              <h1 style={{
                fontWeight: 800, fontSize: '2.4rem', lineHeight: 1.2,
                background: `linear-gradient(135deg, ${course.color}, #64267E)`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                marginBottom: '12px'
              }}>
                {course.fullTitle}
              </h1>
              <p className="mb-3" style={{ color: '#64267E', opacity: 0.85, fontSize: '1.03rem', lineHeight: 1.7, maxWidth: 640 }}>
                {course.description}
              </p>

              {/* Course ID badge */}
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <span style={{ fontSize: '0.78rem', color: '#9E95AD' }}>Course ID:</span>
                <code style={{
                  background: 'rgba(116,52,143,0.1)', color: course.color,
                  padding: '4px 12px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 700,
                  border: `1px solid ${course.color}30`
                }}>
                  {course.id}/{year}/zenithacademy
                </code>
              </div>
            </div>

            {/* Quick Info Card */}
            <div className="col-lg-5">
              <div className="bg-white rounded-4 p-3 p-sm-4" style={{ boxShadow: `0 8px 32px ${course.color}18`, border: `1px solid #C7B6DC` }}>
                <div className="d-flex align-items-center justify-content-center mb-3"
                  style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${course.color}22, ${course.color}10)`, margin: '0 auto 12px' }}>
                  <i className={`fas ${course.icon}`} style={{ fontSize: '1.6rem', color: course.color }}></i>
                </div>

                <div className="row g-2 mb-3">
                  {[
                    { icon: 'fa-clock', label: 'Duration', val: course.duration },
                    { icon: 'fa-money-bill', label: 'Monthly Fee', val: course.fee },
                    { icon: 'fa-tag', label: 'Total Fee', val: course.totalFee },
                    { icon: 'fa-language', label: 'Language', val: course.language },
                    { icon: 'fa-map-marker-alt', label: 'Mode', val: course.mode },
                    { icon: 'fa-users', label: 'Batch Size', val: course.seats },
                    { icon: 'fa-certificate', label: 'Certification', val: course.certification, full: true },
                  ].map((item, i) => (
                    <div key={i} className={item.full ? 'col-12' : 'col-6'}>
                      <div
                        className="d-flex align-items-start gap-2 h-100 rounded-3 p-2"
                        style={{
                          background: 'rgba(222,215,236,0.28)',
                          border: '1px solid #DED7EC'
                        }}
                      >
                        <i className={`fas ${item.icon}`} style={{ color: course.color, marginTop: 3, width: 15, flexShrink: 0, fontSize: '0.82rem' }}></i>
                        <div style={{ minWidth: 0 }}>
                          <small style={{ color: '#9E95AD', fontSize: '0.68rem', display: 'block', lineHeight: 1.2 }}>{item.label}</small>
                          <span style={{ fontWeight: 700, color: '#64267E', fontSize: '0.8rem', lineHeight: 1.3, display: 'block', wordBreak: 'break-word' }}>{item.val}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Link to={`/admission?course=${encodeURIComponent(course.title)}`}
                  className="btn w-100 rounded-pill fw-bold"
                  style={{ background: `linear-gradient(135deg, ${course.color}, #64267E)`, color: '#FFFFFF', padding: '10px', border: 'none' }}>
                  <i className="fas fa-graduation-cap me-2"></i>Enroll Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: 'rgba(222,215,236,0.35)' }}>
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-8">

              {/* ── OBJECTIVES ── */}
              <section className="mb-5">
                <h2 className="fw-800 mb-4" style={{ color: '#64267E', fontSize: '1.5rem' }}>
                  <i className="fas fa-bullseye me-2" style={{ color: course.color }}></i>
                  What You Will Learn
                </h2>
                <div className="row g-2">
                  {course.objectives.map((obj, i) => (
                    <div key={i} className="col-md-6">
                      <div className="d-flex align-items-start gap-2 p-3 rounded-3"
                        style={{ background: '#FFFFFF', border: `1px solid #C7B6DC`, boxShadow: '0 2px 8px rgba(100,38,126,0.05)' }}>
                        <i className="fas fa-check-circle mt-1" style={{ color: course.color, flexShrink: 0 }}></i>
                        <span style={{ color: '#64267E', fontSize: '0.9rem' }}>{obj}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── ROADMAP ── */}
              <section className="mb-5">
                <h2 className="fw-800 mb-4" style={{ color: '#64267E', fontSize: '1.5rem' }}>
                  <i className="fas fa-route me-2" style={{ color: course.color }}></i>
                  Learning Roadmap
                </h2>
                <div className="position-relative">
                  {/* vertical line */}
                  <div style={{
                    position: 'absolute', left: 19, top: 0, bottom: 0,
                    width: 3, background: `linear-gradient(180deg, ${course.color}, #E11D48)`,
                    borderRadius: 2, opacity: 0.3,
                  }} />
                  <div className="d-flex flex-column gap-3">
                    {course.roadmap.map((r, i) => (
                      <div key={i} className="d-flex align-items-start gap-3">
                        <div className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                          style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${course.color}, #64267E)`, color: '#FFFFFF', fontWeight: 800, fontSize: '0.9rem', zIndex: 1 }}>
                          {r.step}
                        </div>
                        <div className="p-3 rounded-3 flex-grow-1"
                          style={{ background: '#FFFFFF', border: `1px solid #C7B6DC`, boxShadow: '0 2px 8px rgba(100,38,126,0.05)' }}>
                          <strong style={{ color: '#64267E', display: 'block', marginBottom: 2 }}>{r.title}</strong>
                          <span style={{ color: '#9E95AD', fontSize: '0.87rem' }}>{r.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── SYLLABUS ── */}
              <section className="mb-5">
                <h2 className="fw-800 mb-4" style={{ color: '#64267E', fontSize: '1.5rem' }}>
                  <i className="fas fa-book-open me-2" style={{ color: course.color }}></i>
                  Course Syllabus
                </h2>
                <div className="d-flex flex-column gap-3">
                  {course.syllabus.map((s, i) => (
                    <details key={i}
                      className="rounded-3"
                      style={{ background: '#FFFFFF', border: `1px solid #C7B6DC`, overflow: 'hidden' }}
                      open={i === 0}
                    >
                      <summary className="p-4 d-flex align-items-center justify-content-between"
                        style={{ cursor: 'pointer', listStyle: 'none', fontWeight: 700, color: '#64267E' }}>
                        <span>
                          <span className="rounded-pill px-2 py-1 me-2"
                            style={{ background: `${course.color}18`, color: course.color, fontSize: '0.72rem', fontWeight: 800 }}>
                            {s.month}
                          </span>
                          {s.title}
                        </span>
                        <i className="fas fa-chevron-down" style={{ color: course.color, fontSize: '0.8rem' }}></i>
                      </summary>
                      <ul className="mb-0 px-4 pb-4" style={{ borderTop: `1px solid #DED7EC` }}>
                        {s.topics.map((topic, j) => (
                          <li key={j} className="d-flex align-items-start gap-2 mt-2">
                            <i className="fas fa-circle mt-2" style={{ color: course.color, fontSize: '0.4rem', flexShrink: 0 }}></i>
                            <span style={{ color: '#64267E', opacity: 0.88, fontSize: '0.9rem' }}>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </section>

            </div>

            {/* ── RIGHT SIDEBAR ── */}
            <div className="col-lg-4">

              {/* Eligibility */}
              <div className="rounded-4 p-4 mb-4"
                style={{ background: '#FFFFFF', border: `1px solid #C7B6DC`, boxShadow: '0 4px 16px rgba(100,38,126,0.06)' }}>
                <h5 className="fw-800 mb-3" style={{ color: '#64267E' }}>
                  <i className="fas fa-user-check me-2" style={{ color: course.color }}></i>Eligibility
                </h5>
                <p style={{ color: '#64267E', opacity: 0.85, fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>{course.eligibility}</p>
              </div>

              {/* Career Prospects */}
              <div className="rounded-4 p-4 mb-4"
                style={{ background: '#FFFFFF', border: `1px solid #C7B6DC`, boxShadow: '0 4px 16px rgba(100,38,126,0.06)' }}>
                <h5 className="fw-800 mb-3" style={{ color: '#64267E' }}>
                  <i className="fas fa-briefcase me-2" style={{ color: course.color }}></i>Career Prospects
                </h5>
                <div className="d-flex flex-column gap-2">
                  {course.careerProspects.map((c, i) => (
                    <div key={i} className="d-flex align-items-center gap-2">
                      <i className="fas fa-arrow-right" style={{ color: course.color, fontSize: '0.75rem' }}></i>
                      <span style={{ color: '#64267E', fontSize: '0.88rem', fontWeight: 600 }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Other Courses */}
              <div className="rounded-4 p-4"
                style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', boxShadow: '0 4px 16px rgba(100,38,126,0.06)' }}>
                <h5 className="fw-800 mb-3" style={{ color: '#64267E' }}>
                  <i className="fas fa-th-large me-2" style={{ color: '#74348F' }}></i>Other Courses
                </h5>
                <div className="d-flex flex-column gap-2">
                  {coursesData.filter(c => c.id !== courseId).map(c => (
                    <button key={c.id}
                      className="d-flex align-items-center gap-2 border-0 rounded-3 p-2 text-start w-100"
                      style={{ background: 'rgba(222,215,236,0.45)', cursor: 'pointer', transition: 'background 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#DED7EC'}
                      onMouseLeave={e => e.currentTarget.style.background = 'rgba(222,215,236,0.45)'}
                      onClick={() => navigate(`/courses/${c.id}/${year}/zenithacademy`)}
                    >
                      <i className={`fas ${c.icon}`} style={{ color: c.color, width: 20 }}></i>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#64267E' }}>{c.title}</div>
                        <div style={{ fontSize: '0.72rem', color: '#9E95AD' }}>{c.duration}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <section className="py-5" style={{ background: `linear-gradient(135deg, #64267E, #74348F, #7C3899)` }}>
        <div className="container text-center">
          <h2 className="fw-800 text-white mb-2">Ready to Start {course.title}?</h2>
          <p style={{ color: '#DED7EC', marginBottom: 24 }}>
            Enroll today and begin your journey with Zenith Academy
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to={`/admission?course=${encodeURIComponent(course.title)}`} className="btn rounded-pill px-5 py-3 fw-bold"
              style={{ background: '#FFFFFF', color: '#74348F' }}>
              <i className="fas fa-graduation-cap me-2"></i>Enroll Now
            </Link>
            <a href="https://wa.me/" target="_blank" rel="noreferrer"
              className="btn rounded-pill px-5 py-3 fw-bold"
              style={{ background: '#25D366', color: '#FFFFFF' }}>
              <i className="fab fa-whatsapp me-2"></i>WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <style>{`
        details > summary::-webkit-details-marker { display: none; }
        details[open] summary i.fa-chevron-down { transform: rotate(180deg); transition: transform 0.2s; }
        .fw-800 { font-weight: 800; }
        
        /* Back button hover animation */
        .back-btn {
          transition: all 0.3s ease;
        }
      `}</style>
    </>
  );
}