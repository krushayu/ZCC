import { useNavigate } from 'react-router-dom';
import coursesData from '../data/courses.json';

const parseDurationMonths = (duration = '') => {
  const match = String(duration).match(/(\d+(?:\.\d+)?)\s*(year|yr|month|week|day)/i);
  if (!match) return Number.MAX_SAFE_INTEGER;
  const value = parseFloat(match[1]);
  const unit = match[2].toLowerCase();
  if (unit.startsWith('year') || unit.startsWith('yr')) return value * 12;
  if (unit.startsWith('week')) return value / 4;
  if (unit.startsWith('day')) return value / 30;
  return value;
};

const sortedCourses = [...coursesData].sort(
  (a, b) => parseDurationMonths(a.duration) - parseDurationMonths(b.duration)
);

export default function Courses() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      <section className="py-5">
        <div className="container">
          <div className="text-start mb-5">
            <h1 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              Courses
            </h1>
            <p style={{ color: '#9E95AD', maxWidth: 640, margin: 0, lineHeight: 1.7 }}>
              Practical, career-focused courses with trainer guidance, hands-on practice, and structured batches.
            </p>
          </div>

          <div className="row g-4">
            {sortedCourses.map((course) => (
              <div key={course.id} className="col-md-6 col-lg-4">
                <article
                  className="h-100 rounded-4 overflow-hidden d-flex flex-column"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DED7EC',
                    boxShadow: '0 4px 22px rgba(100,38,126,0.08)'
                  }}
                >
                  <div
                    className="text-center p-4"
                    style={{
                      background: `linear-gradient(135deg, ${course.color}18, ${course.color}08)`,
                      borderBottom: `3px solid ${course.color}`
                    }}
                  >
                    <i className={`fas ${course.icon}`} style={{ color: course.color, fontSize: '3rem' }}></i>
                  </div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h2 className="h5 fw-700 mb-1" style={{ color: '#64267E' }}>
                      {course.title}
                    </h2>
                    <p className="mb-3" style={{ color: '#9E95AD', fontSize: '0.92rem' }}>
                      {course.fullTitle}
                    </p>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <span className="rounded-pill px-3 py-1" style={{ background: `${course.color}14`, color: course.color, fontSize: '0.78rem', fontWeight: 700 }}>
                        <i className="fas fa-clock me-1"></i>{course.duration}
                      </span>
                      <span className="rounded-pill px-3 py-1" style={{ background: 'rgba(116,52,143,0.1)', color: '#74348F', fontSize: '0.78rem', fontWeight: 700 }}>
                        {course.level}
                      </span>
                    </div>
                    <div className="mt-auto" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <button
                        className="btn w-100 rounded-pill fw-semibold"
                        style={{
                          background: `linear-gradient(135deg, ${course.color}, #7C3899)`,
                          color: '#FFFFFF',
                          fontSize: '0.9rem',
                          border: 'none'
                        }}
                        onClick={() => navigate(`/courses/${course.id}/${year}/zenithacademy`)}
                      >
                        View Details <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                      <button
                        className="btn w-100 rounded-pill fw-semibold"
                        style={{
                          background: 'linear-gradient(135deg, #E11D48, #74348F)',
                          color: '#FFFFFF',
                          fontSize: '0.9rem',
                          border: 'none',
                          boxShadow: '0 4px 14px rgba(225,29,72,0.28)'
                        }}
                        onClick={() => navigate(`/admission?course=${encodeURIComponent(course.title)}`)}
                      >
                        🎓 Enroll Now
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <div
            className="mt-5 p-4 rounded-4 text-center"
            style={{
              background: 'linear-gradient(135deg, rgba(222,215,236,0.7), rgba(199,182,220,0.4))',
              border: '1px solid #C7B6DC'
            }}
          >
            <i className="fas fa-circle-info me-2" style={{ color: '#74348F' }}></i>
            <span style={{ color: '#64267E', fontWeight: 700 }}>
              If you need any other course, please inform us. It will be provided for you.
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
