import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import coursesData from '../data/courses.json';

const normalize = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const tokensFrom = (value) => normalize(value).split(' ').filter(Boolean);

const distance = (a, b) => {
  if (a === b) return 0;
  if (!a || !b) return Math.max(a.length, b.length);

  const previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  const current = Array(b.length + 1);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    previous.splice(0, previous.length, ...current);
  }

  return previous[b.length];
};

const searchableText = (course) => {
  const syllabus = course.syllabus?.flatMap((item) => [item.title, ...(item.topics || [])]) || [];
  const roadmap = course.roadmap?.flatMap((item) => [item.title, item.desc]) || [];

  return [
    course.id,
    course.title,
    course.fullTitle,
    course.duration,
    course.level,
    course.mode,
    course.description,
    course.eligibility,
    ...(course.objectives || []),
    ...(course.careerProspects || []),
    ...syllabus,
    ...roadmap
  ].join(' ');
};

const scoreResult = (query, course) => {
  const normalizedQuery = normalize(query);
  const queryTokens = tokensFrom(query);
  const title = normalize(`${course.title} ${course.fullTitle} ${course.id}`);
  const text = normalize(searchableText(course));
  const textTokens = new Set(tokensFrom(text));

  if (!normalizedQuery) return 0;
  if (title === normalizedQuery) return 120;
  if (title.includes(normalizedQuery)) return 95;
  if (text.includes(normalizedQuery)) return 70;

  return queryTokens.reduce((score, token) => {
    if (textTokens.has(token)) return score + 24;

    const fuzzyMatch = [...textTokens].some((word) => {
      if (token.length < 4 || word.length < 4) return false;
      return word.includes(token) || token.includes(word) || distance(token, word) <= 2;
    });

    return fuzzyMatch ? score + 10 : score;
  }, 0);
};

const buildResults = (query) => {
  return coursesData
    .map((course) => ({
      ...course,
      category: 'Course',
      path: `/courses/${course.id}/${new Date().getFullYear()}/zenithacademy`,
      score: scoreResult(query, course)
    }))
    .filter((course) => course.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
};

export default function Search() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  const results = useMemo(() => buildResults(query), [query]);

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      <section
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #DED7EC 60%, rgba(199,182,220,0.5) 100%)',
          padding: '60px 0 45px',
          borderBottom: '1px solid #C7B6DC'
        }}
      >
        <div className="container">
          <span
            className="d-inline-block px-4 py-2 rounded-pill mb-3"
            style={{ background: 'rgba(116,52,143,0.12)', color: '#74348F', fontSize: '0.8rem', fontWeight: 700 }}
          >
            <i className="fas fa-search me-2"></i>
            SEARCH RESULTS
          </span>
          <h1 className="fw-800 mb-2" style={{ color: '#64267E' }}>
            Results for <span style={{ color: '#E11D48' }}>{query || 'your search'}</span>
          </h1>
          <p style={{ color: '#6B2D86', opacity: 0.85, margin: 0 }}>
            {results.length ? `${results.length} valid result found from available courses.` : 'No matching course found in available data.'}
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          {results.length ? (
            <div className="row g-4">
              {results.map((course) => (
                <div key={`${course.category}-${course.id}`} className="col-md-6 col-lg-4">
                  <article
                    className="h-100 rounded-4 overflow-hidden"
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
                    <div className="p-4">
                      <span className="rounded-pill px-3 py-1 d-inline-block mb-3" style={{ background: `${course.color}14`, color: course.color, fontSize: '0.75rem', fontWeight: 800 }}>
                        {course.category}
                      </span>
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
                        <span className="rounded-pill px-3 py-1" style={{ background: 'rgba(225,29,72,0.1)', color: '#E11D48', fontSize: '0.78rem', fontWeight: 700 }}>
                          {course.level}
                        </span>
                      </div>
                      <button
                        className="btn w-100 rounded-pill fw-semibold"
                        style={{
                          background: `linear-gradient(135deg, ${course.color}, #7C3899)`,
                          color: '#FFFFFF',
                          fontSize: '0.9rem',
                          border: 'none'
                        }}
                        onClick={() => navigate(course.path)}
                      >
                        Open Result <i className="fas fa-arrow-right ms-2"></i>
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="text-center rounded-4 p-5"
              style={{
                background: 'linear-gradient(135deg, rgba(222,215,236,0.7), rgba(199,182,220,0.4))',
                border: '1px solid #C7B6DC'
              }}
            >
              <i className="fas fa-magnifying-glass" style={{ color: '#74348F', fontSize: '3rem', marginBottom: 16 }}></i>
              <h2 className="h4 fw-800" style={{ color: '#64267E' }}>No valid result found</h2>
              <p style={{ color: '#6B2D86', opacity: 0.85, maxWidth: 560, margin: '0 auto 24px' }}>
                Try searching a course name like DCA, ADCA, Basic Computer, Web Development, Python, MS Office, Graphic Design, or Digital Marketing.
              </p>
              <button
                className="btn rounded-pill px-5 py-2 fw-bold"
                style={{ background: 'linear-gradient(135deg, #74348F, #64267E)', color: '#FFFFFF', border: 'none' }}
                onClick={() => navigate('/courses')}
              >
                Visit Courses <i className="fas fa-arrow-right ms-2"></i>
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
