import { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const GALLERY_CATEGORIES = [
  'All',
  'Computer Lab',
  'Classrooms',
  'Workshops',
  'Events & Awards',
];

const PLACEHOLDER_SLOTS = [
  {
    id: 'lab-practicals',
    category: 'Computer Lab',
    title: 'Modern Computer Lab Sessions',
    subtitle: 'Practical training & guided coding workstations',
    icon: 'fa-desktop',
    accent: '#74348F',
  },
  {
    id: 'classroom-teaching',
    category: 'Classrooms',
    title: 'Interactive Classroom Batches',
    subtitle: 'Focused concept teaching with faculty mentoring',
    icon: 'fa-chalkboard-teacher',
    accent: '#E11D48',
  },
  {
    id: 'workshops-seminars',
    category: 'Workshops',
    title: 'Tech Workshops & Career Seminars',
    subtitle: 'Hands-on mini-projects and career orientation days',
    icon: 'fa-laptop-code',
    accent: '#64267E',
  },
  {
    id: 'certificate-ceremony',
    category: 'Events & Awards',
    title: 'Certificate Distribution Ceremony',
    subtitle: 'Celebrating graduating students and batch toppers',
    icon: 'fa-award',
    accent: '#7C3899',
  },
  {
    id: 'student-projects',
    category: 'Computer Lab',
    title: 'Student Project Showcases',
    subtitle: 'Websites, design portfolios, and Tally lab assignments',
    icon: 'fa-project-diagram',
    accent: '#6B2D86',
  },
  {
    id: 'coaching-batches',
    category: 'Classrooms',
    title: 'Academic Coaching & Test Series',
    subtitle: 'Regular assessments and doubt-clearing sessions',
    icon: 'fa-book-reader',
    accent: '#E11D48',
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleSlots =
    selectedCategory === 'All'
      ? PLACEHOLDER_SLOTS
      : PLACEHOLDER_SLOTS.filter((slot) => slot.category === selectedCategory);

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      <style>{`
        .gal-slot-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .gal-slot-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 34px rgba(100, 38, 126, 0.1) !important;
          border-color: #74348F !important;
        }
        .gal-filter-btn {
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .gal-filter-btn:hover {
          transform: translateY(-1px);
        }
      `}</style>

      {/* ═══════════ HERO BANNER ═══════════ */}
      <section
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #DED7EC 62%, rgba(199,182,220,0.48) 100%)',
          padding: '54px 0 46px',
          borderBottom: '1px solid #C7B6DC',
        }}
      >
        <div className="container">
          <div className="text-center mx-auto" style={{ maxWidth: 680 }}>
            <span
              className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
              style={{
                background: '#FFFFFF',
                border: '1px solid #C7B6DC',
                color: '#74348F',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
              }}
            >
              <i className="fas fa-images" style={{ color: '#E11D48' }}></i>
              Campus &amp; Events Gallery
            </span>

            <h1 className="fw-800 mb-3" style={{ color: '#64267E', fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)' }}>
              Zenith <span style={{ color: '#E11D48' }}>Gallery</span>
            </h1>

            <p className="mb-4" style={{ color: '#6B2D86', fontSize: '1rem', lineHeight: 1.7 }}>
              A glimpse into our computer labs, interactive classes, student showcases, and campus celebrations.
            </p>

            {/* Notice pill */}
            <div
              className="d-inline-flex align-items-center gap-2 rounded-pill px-4 py-2"
              style={{
                background: 'rgba(225, 29, 72, 0.08)',
                border: '1px solid rgba(225, 29, 72, 0.3)',
                color: '#E11D48',
                fontSize: '0.84rem',
                fontWeight: 700,
              }}
            >
              <i className="fas fa-clock"></i>
              Images Added Soon — Photo collection is currently being updated
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FILTER TABS & PLACEHOLDER FRAMES ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          {/* Category Filter Tabs */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className="btn rounded-pill px-4 py-2 fw-bold gal-filter-btn"
                  style={{
                    fontSize: '0.84rem',
                    background: active ? 'linear-gradient(135deg, #74348F, #64267E)' : '#FFFFFF',
                    color: active ? '#FFFFFF' : '#64267E',
                    border: `1.5px solid ${active ? '#74348F' : '#C7B6DC'}`,
                    boxShadow: active ? '0 4px 16px rgba(116, 52, 143, 0.24)' : 'none',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Empty Image Placeholder Grid */}
          <div className="row g-4">
            {visibleSlots.map((slot) => (
              <div key={slot.id} className="col-md-6 col-lg-4">
                <article
                  className="gal-slot-card rounded-4 overflow-hidden h-100 d-flex flex-column"
                  style={{
                    background: '#FFFFFF',
                    border: '1.5px dashed #C7B6DC',
                    boxShadow: '0 6px 22px rgba(100, 38, 126, 0.05)',
                  }}
                >
                  {/* Blank Photo Area */}
                  <div
                    className="d-flex flex-column align-items-center justify-content-center text-center p-4"
                    style={{
                      minHeight: 220,
                      background: `linear-gradient(135deg, rgba(222,215,236,0.55), rgba(255,255,255,0.92))`,
                      borderBottom: '1px dashed #C7B6DC',
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{
                        width: 64,
                        height: 64,
                        background: '#FFFFFF',
                        border: `1.5px solid #C7B6DC`,
                        color: slot.accent,
                        fontSize: '1.6rem',
                        boxShadow: '0 4px 14px rgba(100,38,126,0.08)',
                      }}
                    >
                      <i className={`fas ${slot.icon}`}></i>
                    </div>
                    <span
                      className="rounded-pill px-3 py-1 fw-800 mb-2"
                      style={{
                        background: 'rgba(116, 52, 143, 0.1)',
                        color: '#74348F',
                        fontSize: '0.78rem',
                        letterSpacing: '0.5px',
                      }}
                    >
                      <i className="fas fa-camera me-1" style={{ color: '#E11D48' }}></i>
                      Images Added Soon
                    </span>
                    <small style={{ color: '#9E95AD', fontSize: '0.76rem' }}>
                      Photos for this section will be uploaded shortly
                    </small>
                  </div>

                  {/* Caption Bar */}
                  <div className="p-3 p-sm-4">
                    <span
                      className="d-inline-block rounded-pill px-2 py-1 mb-2 fw-bold"
                      style={{
                        background: `${slot.accent}14`,
                        color: slot.accent,
                        fontSize: '0.7rem',
                      }}
                    >
                      {slot.category}
                    </span>
                    <h2 className="h6 fw-800 mb-1" style={{ color: '#64267E' }}>
                      {slot.title}
                    </h2>
                    <p className="mb-0" style={{ color: '#9E95AD', fontSize: '0.84rem', lineHeight: 1.5 }}>
                      {slot.subtitle}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ BOTTOM CTA ═══════════ */}
      <section className="py-5" style={{ background: 'rgba(222, 215, 236, 0.35)', borderTop: '1px solid #DED7EC' }}>
        <div className="container">
          <div
            className="rounded-4 p-4 p-sm-5 text-center text-white"
            style={{
              background: 'linear-gradient(135deg, #64267E, #74348F, #7C3899)',
              boxShadow: '0 16px 40px rgba(100, 38, 126, 0.22)',
            }}
          >
            <h2 className="h3 fw-800 mb-2">Want to Visit Our Campus in Person?</h2>
            <p className="mb-4 mx-auto" style={{ color: '#DED7EC', maxWidth: 560, fontSize: '0.96rem' }}>
              Drop by Zenith Computer Academy to tour our labs, meet faculty members, and attend a demo class.
            </p>
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Link
                to="/contact"
                className="btn rounded-pill px-4 py-2 fw-bold"
                style={{ background: '#FFFFFF', color: '#74348F', border: 'none' }}
              >
                <i className="fas fa-map-marker-alt me-2" style={{ color: '#E11D48' }}></i>
                Contact &amp; Directions
              </Link>
              <Link
                to="/courses"
                className="btn rounded-pill px-4 py-2 fw-bold"
                style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF', border: '1.5px solid #C7B6DC' }}
              >
                <i className="fas fa-book-open me-2"></i>
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
