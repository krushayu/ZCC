import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const WHATSAPP_NO = '919263120049';

const STUDENT_SERVICES = [
  {
    slug: 'certificate-verification',
    title: 'Certificate Verification',
    shortDesc: 'Verify your certificate online',
    badge: 'ONLINE VERIFICATION',
    icon: 'fa-certificate',
    color: '#74348F',
    headline: 'Online Certificate Verification Portal',
    description:
      'Students, employers, and institutions will soon be able to verify Zenith Computer Academy certificates online using the Certificate Number or Admission ID.',
    previewLabel: 'Certificate / Registration Number',
    previewPlaceholder: 'e.g. ZEN-2026-CERT-001',
    previewButton: 'Verify Certificate',
    plannedFeatures: [
      'Instant authenticity check using Certificate ID',
      'Display student name, completed course, and issue date',
      'QR code scan verification support for employers',
      'Tamper-proof digital verification badge',
    ],
  },
  {
    slug: 'course-result',
    title: 'Course Result',
    shortDesc: 'Check your exam results',
    badge: 'EXAM RESULTS',
    icon: 'fa-chart-bar',
    color: '#E11D48',
    headline: 'Online Course Result Portal',
    description:
      'Our digital result portal is under development. Soon you will be able to check practical, theory, and grade reports online right after exam evaluation.',
    previewLabel: 'Roll Number / Student Registration ID',
    previewPlaceholder: 'e.g. 2026_STU_001',
    previewButton: 'Check Result',
    plannedFeatures: [
      'Subject-wise marks and practical assessment breakdown',
      'Overall percentage, grade, and pass/merit status',
      'Printable provisional mark sheet download',
      'Direct batch-wise result notifications',
    ],
  },
  {
    slug: 'admit-card-download',
    title: 'Admit Card Download',
    shortDesc: 'Download your admit card',
    badge: 'EXAM HALL TICKET',
    icon: 'fa-id-card',
    color: '#64267E',
    headline: 'Online Admit Card Download Portal',
    description:
      'Soon students appearing in monthly tests, practical exams, or final assessments will be able to download their official hall ticket directly from this portal.',
    previewLabel: 'Registration ID / Mobile Number',
    previewPlaceholder: 'e.g. 2026_STU_001',
    previewButton: 'Download Admit Card',
    plannedFeatures: [
      'One-click PDF admit card download before exam day',
      'Exam date, batch slot, lab seat, and center details',
      'Candidate photograph and roll number printout',
      'Important exam instructions on every hall ticket',
    ],
  },
];

const OVERVIEW_DATA = {
  slug: '',
  title: 'Student Services',
  shortDesc: 'Digital student portals coming soon',
  badge: 'STUDENT PORTAL',
  icon: 'fa-user-graduate',
  color: '#74348F',
  headline: 'Student Services Portal — Coming Soon',
  description:
    'We are building fast online student tools for Certificate Verification, Course Results, and Admit Card downloads. Select any service below or contact our academy office for instant manual support.',
  plannedFeatures: [
    'Online Certificate Verification by Registration ID',
    'Course Exam Results & Digital Grade Reports',
    'Instant Exam Admit Card PDF Downloads',
    'Currently available manually via Academy Office & WhatsApp',
  ],
};

const SERVICE_BY_SLUG = Object.fromEntries(STUDENT_SERVICES.map((s) => [s.slug, s]));

export default function StudentServices() {
  const { serviceSlug } = useParams();
  const activeService = serviceSlug ? SERVICE_BY_SLUG[serviceSlug] || null : null;
  const activeKey = activeService ? activeService.slug : 'overview';
  const data = activeService || OVERVIEW_DATA;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeKey]);

  const helpMessage = `Hello Sir,\nI need assistance regarding *${data.title}* at Zenith Computer Academy. Please guide me.`;
  const whatsappHelpUrl = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(helpMessage)}`;

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      <style>{`
        .svc-pill {
          transition: all 0.22s ease;
          text-decoration: none;
        }
        .svc-pill:hover {
          transform: translateY(-2px);
          border-color: #74348F !important;
        }
        .svc-card {
          transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
        }
        .svc-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 34px rgba(100, 38, 126, 0.12) !important;
          border-color: #74348F !important;
        }
      `}</style>

      {/* ═══════════ SERVICE TABS BAR ═══════════ */}
      <section
        style={{
          background: 'rgba(222, 215, 236, 0.45)',
          borderBottom: '1px solid #C7B6DC',
          padding: '14px 0',
        }}
      >
        <div className="container">
          <div className="d-flex flex-wrap align-items-center gap-2">
            <Link
              to="/student-services"
              className="svc-pill rounded-pill px-3 py-1 fw-bold"
              style={{
                fontSize: '0.8rem',
                background: activeKey === 'overview' ? '#74348F' : '#FFFFFF',
                color: activeKey === 'overview' ? '#FFFFFF' : '#64267E',
                border: `1.5px solid ${activeKey === 'overview' ? '#74348F' : '#C7B6DC'}`,
              }}
            >
              <i className="fas fa-th-large me-1"></i>All Student Services
            </Link>

            {STUDENT_SERVICES.map((svc) => {
              const isActive = activeKey === svc.slug;
              return (
                <Link
                  key={svc.slug}
                  to={`/student-services/${svc.slug}`}
                  className="svc-pill rounded-pill px-3 py-1 fw-bold"
                  style={{
                    fontSize: '0.8rem',
                    background: isActive ? `linear-gradient(135deg, ${svc.color}, #7C3899)` : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#64267E',
                    border: `1.5px solid ${isActive ? svc.color : '#C7B6DC'}`,
                    boxShadow: isActive ? '0 4px 12px rgba(116,52,143,0.24)' : 'none',
                  }}
                >
                  <i className={`fas ${svc.icon} me-1`}></i>
                  {svc.title}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ COMING SOON SHOWCASE ═══════════ */}
      <section
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #DED7EC 65%, rgba(199,182,220,0.48) 100%)',
          padding: '54px 0 64px',
          borderBottom: '1px solid #C7B6DC',
        }}
      >
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb mb-0" style={{ fontSize: '0.82rem' }}>
              <li className="breadcrumb-item">
                <Link to="/" style={{ color: '#74348F', textDecoration: 'none', fontWeight: 600 }}>
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/student-services" style={{ color: '#74348F', textDecoration: 'none', fontWeight: 600 }}>
                  Student Services
                </Link>
              </li>
              {activeService && (
                <li className="breadcrumb-item active" style={{ color: '#E11D48', fontWeight: 700 }} aria-current="page">
                  {activeService.title}
                </li>
              )}
            </ol>
          </nav>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div
                className="rounded-4 overflow-hidden"
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid #C7B6DC',
                  boxShadow: '0 18px 48px rgba(100, 38, 126, 0.12)',
                }}
              >
                <div className="row g-0 align-items-stretch">
                  {/* Left Coming Soon Status */}
                  <div className="col-lg-7 p-4 p-sm-5 d-flex flex-column justify-content-center">
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                      <span
                        className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                        style={{
                          background: `${data.color}16`,
                          color: data.color,
                          fontSize: '0.73rem',
                          fontWeight: 800,
                          letterSpacing: '1px',
                        }}
                      >
                        <i className={`fas ${data.icon}`}></i>
                        {data.badge}
                      </span>

                      <span
                        className="d-inline-flex align-items-center gap-1 px-3 py-1 rounded-pill"
                        style={{
                          background: 'rgba(225, 29, 72, 0.1)',
                          border: '1px solid rgba(225, 29, 72, 0.3)',
                          color: '#E11D48',
                          fontSize: '0.73rem',
                          fontWeight: 800,
                          letterSpacing: '0.8px',
                        }}
                      >
                        <i className="fas fa-hourglass-half"></i>
                        COMING SOON
                      </span>
                    </div>

                    <h1 className="fw-800 mb-3" style={{ color: '#64267E', fontSize: 'clamp(1.75rem, 3.4vw, 2.4rem)', lineHeight: 1.2 }}>
                      {data.headline}
                    </h1>

                    <p className="mb-4" style={{ color: '#6B2D86', fontSize: '0.98rem', lineHeight: 1.75 }}>
                      {data.description}
                    </p>

                    {/* Preview Disabled Portal Form (if on a sub-service) */}
                    {activeService && (
                      <div
                        className="rounded-4 p-3 p-sm-4 mb-4"
                        style={{
                          background: 'rgba(222, 215, 236, 0.42)',
                          border: '1.5px dashed #C7B6DC',
                        }}
                      >
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span className="fw-800" style={{ color: '#64267E', fontSize: '0.8rem' }}>
                            {activeService.previewLabel}
                          </span>
                          <span
                            className="rounded-pill px-2 py-1 fw-bold"
                            style={{ background: '#FFFFFF', color: '#E11D48', fontSize: '0.68rem', border: '1px solid #C7B6DC' }}
                          >
                            Launching Soon
                          </span>
                        </div>
                        <div className="d-flex flex-column flex-sm-row gap-2">
                          <input
                            type="text"
                            disabled
                            readOnly
                            value=""
                            placeholder={activeService.previewPlaceholder}
                            className="form-control"
                            style={{
                              borderRadius: 10,
                              border: '1.5px solid #C7B6DC',
                              background: '#FFFFFF',
                              color: '#9E95AD',
                              opacity: 0.8,
                              cursor: 'not-allowed',
                            }}
                          />
                          <button
                            type="button"
                            disabled
                            className="btn rounded-pill px-4 fw-bold flex-shrink-0"
                            style={{
                              background: '#C7B6DC',
                              color: '#64267E',
                              border: 'none',
                              cursor: 'not-allowed',
                            }}
                          >
                            <i className="fas fa-lock me-2"></i>
                            {activeService.previewButton}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="d-flex flex-wrap gap-3">
                      <a
                        href={whatsappHelpUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn rounded-pill px-4 py-2 fw-bold"
                        style={{
                          background: '#25D366',
                          color: '#FFFFFF',
                          border: 'none',
                          boxShadow: '0 6px 18px rgba(37, 211, 102, 0.3)',
                        }}
                      >
                        <i className="fab fa-whatsapp me-2"></i>Request Help on WhatsApp
                      </a>
                      <Link
                        to="/contact"
                        className="btn rounded-pill px-4 py-2 fw-bold"
                        style={{
                          background: '#DED7EC',
                          color: '#74348F',
                          border: '1.5px solid #C7B6DC',
                        }}
                      >
                        <i className="fas fa-phone-alt me-2"></i>Contact Office
                      </Link>
                    </div>
                  </div>

                  {/* Right Upcoming Features Panel */}
                  <div
                    className="col-lg-5 p-4 p-sm-5 text-white d-flex flex-column justify-content-between"
                    style={{
                      background: `linear-gradient(145deg, #64267E 0%, ${data.color} 58%, #7C3899 100%)`,
                    }}
                  >
                    <div>
                      <div
                        className="d-inline-flex align-items-center justify-content-center rounded-4 mb-3"
                        style={{
                          width: 62,
                          height: 62,
                          background: 'rgba(255, 255, 255, 0.14)',
                          border: '1px solid rgba(255, 255, 255, 0.24)',
                          color: '#FDE047',
                          fontSize: '1.65rem',
                        }}
                      >
                        <i className={`fas ${data.icon}`}></i>
                      </div>

                      <div
                        className="fw-800 text-uppercase mb-2"
                        style={{ color: '#FDE047', fontSize: '0.75rem', letterSpacing: '1.4px' }}
                      >
                        Upcoming Feature Preview
                      </div>

                      <h2 className="h4 fw-800 mb-3">What&apos;s Launching Here</h2>

                      <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                        {data.plannedFeatures.map((feat) => (
                          <li key={feat} className="d-flex align-items-start gap-2" style={{ fontSize: '0.9rem', color: '#DED7EC' }}>
                            <i className="fas fa-check-circle mt-1 flex-shrink-0" style={{ color: '#FDE047' }}></i>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="mt-4 pt-3"
                      style={{ borderTop: '1px solid rgba(255, 255, 255, 0.18)', fontSize: '0.82rem', color: '#DED7EC' }}
                    >
                      <i className="fas fa-info-circle me-2" style={{ color: '#FDE047' }}></i>
                      Currently available at Zenith Computer Academy office (<strong>+91 92631 20049</strong>).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ ALL 3 STUDENT SERVICES CARDS ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="h4 fw-800 mb-1" style={{ color: '#64267E' }}>
              All Student Services
            </h2>
            <p className="mb-0" style={{ color: '#9E95AD', fontSize: '0.9rem' }}>
              Select a portal option to view status and details
            </p>
          </div>

          <div className="row g-4">
            {STUDENT_SERVICES.map((svc) => {
              const isCurrent = activeKey === svc.slug;
              return (
                <div key={svc.slug} className="col-md-4">
                  <Link
                    to={`/student-services/${svc.slug}`}
                    className="svc-card d-block text-decoration-none rounded-4 p-4 h-100"
                    style={{
                      background: isCurrent ? 'rgba(222, 215, 236, 0.45)' : '#FFFFFF',
                      border: `1.5px solid ${isCurrent ? svc.color : '#DED7EC'}`,
                      boxShadow: '0 6px 20px rgba(100, 38, 126, 0.05)',
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle"
                        style={{
                          width: 48,
                          height: 48,
                          background: `${svc.color}16`,
                          color: svc.color,
                          fontSize: '1.25rem',
                        }}
                      >
                        <i className={`fas ${svc.icon}`}></i>
                      </div>
                      <span
                        className="rounded-pill px-3 py-1 fw-800"
                        style={{
                          background: 'rgba(225, 29, 72, 0.1)',
                          color: '#E11D48',
                          fontSize: '0.68rem',
                        }}
                      >
                        Coming Soon
                      </span>
                    </div>
                    <h3 className="h6 fw-800 mb-1" style={{ color: '#64267E' }}>
                      {svc.title}
                    </h3>
                    <p className="mb-2" style={{ color: '#9E95AD', fontSize: '0.85rem' }}>
                      {svc.shortDesc}
                    </p>
                    <span style={{ color: svc.color, fontSize: '0.82rem', fontWeight: 700 }}>
                      View Portal Status <i className="fas fa-arrow-right ms-1"></i>
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
