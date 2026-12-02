import { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const WHATSAPP_NO = '919263120049';

const COURSE_OPTIONS = [
  'DCA (Diploma in Computer Applications)',
  'ADCA (Advanced Diploma in Computer Applications)',
  'Basic Computer Course',
  'Microsoft Office Specialist (MS Office)',
  'Tally Prime with GST',
  'Full Stack Web Development',
  'Python Programming',
  'Professional Graphic Design',
  'Digital Marketing — Complete Course',
  'Professional Video Editing',
  'Mobile App Development (Android & iOS)',
  'Cybersecurity & Ethical Hacking',
  'C & C++ Programming',
  'Core Java',
  'Academic Coaching (Classes 7th – 12th)',
];

function formatDob(dateStr) {
  if (!dateStr || !dateStr.includes('-')) return dateStr || '';
  const [year, month, day] = dateStr.split('-');
  return `${day}-${month}-${year}`;
}

function buildWhatsAppUrl(formData, submittedAt) {
  const lines = [
    `*New Admission Form (${new Date().getFullYear()}) — Zenith Computer Academy*`,
    '',
    `- *Student's Name:* ${formData.student_name.trim()}`,
    `- *Father's Name:* ${formData.father_name.trim()}`,
    `- *Mobile Number:* ${formData.mobile.trim()}`,
    `- *Date of Birth:* ${formatDob(formData.dob)}`,
    `- *Selected Course:* ${formData.course}`,
    `- *Submitted At:* ${submittedAt}`,
    '',
    'Please confirm my admission details. Thank you!',
  ];
  return `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function NewAdmissionPage() {
  const currentYear = new Date().getFullYear();
  const todayIso = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    student_name: '',
    father_name: '',
    mobile: '',
    dob: '',
    course: COURSE_OPTIONS[0],
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState(null);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);

  const updateField = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (error) setError('');
  };

  const validateForm = () => {
    const errors = {};
    const missing = [];

    if (!formData.student_name.trim()) {
      errors.student_name = true;
      missing.push("Student's Name");
    }
    if (!formData.father_name.trim()) {
      errors.father_name = true;
      missing.push("Father's Name");
    }
    if (!/^\d{10}$/.test(formData.mobile.trim())) {
      errors.mobile = true;
      missing.push('valid 10-digit Mobile Number');
    }
    if (!formData.dob.trim()) {
      errors.dob = true;
      missing.push('Date of Birth');
    }
    if (!formData.course.trim()) {
      errors.course = true;
      missing.push('Course');
    }

    setFieldErrors(errors);
    if (missing.length > 0) {
      setError(`Please enter ${missing.join(', ')}.`);
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const snapshot = { ...formData };
    const waUrl = buildWhatsAppUrl(snapshot, submittedAt);

    const popup = window.open(waUrl, '_blank');
    setPopupBlocked(!popup);
    setWhatsappUrl(waUrl);
    setSubmittedData({ ...snapshot, submittedAt });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setWhatsappUrl('');
    setPopupBlocked(false);
    setFieldErrors({});
    setError('');
    setFormData({
      student_name: '',
      father_name: '',
      mobile: '',
      dob: '',
      course: COURSE_OPTIONS[0],
    });
  };

  return (
    <main
      style={{
        minHeight: 'calc(100vh - 140px)',
        background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(222, 215, 236, 0.45) 100%)',
        padding: '48px 0 64px',
        fontFamily: "'Ek Mukta', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <style>{`
        .new-adm-input {
          width: 100%;
          padding: 12px 15px;
          border: 1.5px solid #C7B6DC;
          border-radius: 12px;
          font-size: 0.94rem;
          color: #64267E;
          background: #FFFFFF;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .new-adm-input::placeholder {
          color: #9E95AD;
        }
        .new-adm-input:focus {
          border-color: #74348F;
          box-shadow: 0 0 0 3px rgba(116, 52, 143, 0.16);
        }
        .new-adm-input.new-adm-err {
          border-color: #E11D48;
          background: rgba(225, 29, 72, 0.03);
        }
        .new-adm-label {
          display: block;
          font-size: 0.8rem;
          font-weight: 700;
          color: #64267E;
          margin-bottom: 6px;
        }
        .new-adm-submit {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .new-adm-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgba(225, 29, 72, 0.36) !important;
        }
      `}</style>

      <div className="container" style={{ maxWidth: 1020 }}>
        {/* Page Heading */}
        <div className="text-center mb-4 pb-2">
          <span
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2"
            style={{
              background: '#DED7EC',
              border: '1px solid #C7B6DC',
              color: '#74348F',
              fontSize: '0.74rem',
              fontWeight: 800,
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
            }}
          >
            <i className="fas fa-graduation-cap" style={{ color: '#E11D48' }}></i>
            Admissions Open {currentYear}
          </span>
          <h1 className="fw-800 mb-2" style={{ color: '#64267E', fontSize: 'clamp(1.7rem, 3.4vw, 2.35rem)' }}>
            New Admission Form{' '}
            <span style={{ color: '#E11D48' }}>({currentYear})</span>
          </h1>
          <p className="mb-0 mx-auto" style={{ color: '#9E95AD', maxWidth: 560, fontSize: '0.94rem' }}>
            Fill in your basic student details below and send your application directly to our admission desk on WhatsApp.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Left Panel */}
          <div className="col-lg-5">
            <div
              className="rounded-4 p-4 p-sm-4 h-100 d-flex flex-column justify-content-between text-white"
              style={{
                background: 'linear-gradient(145deg, #64267E 0%, #74348F 55%, #7C3899 100%)',
                boxShadow: '0 18px 42px rgba(100, 38, 126, 0.24)',
              }}
            >
              <div>
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-4 mb-3"
                  style={{
                    width: 54,
                    height: 54,
                    background: 'rgba(255, 255, 255, 0.14)',
                    border: '1px solid rgba(255, 255, 255, 0.24)',
                    fontSize: '1.45rem',
                    color: '#FDE047',
                  }}
                >
                  <i className="fas fa-bolt"></i>
                </div>

                <h2 className="h4 fw-800 mb-2">Fast-Track WhatsApp Admission</h2>
                <p style={{ color: '#DED7EC', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  Skip lengthy paperwork. Submit your quick registration and your details go straight to our official WhatsApp admission desk for instant confirmation.
                </p>

                <div className="d-flex flex-column gap-3 mt-4">
                  {[
                    {
                      icon: 'fa-user-edit',
                      title: '1. Enter Basic Details',
                      desc: 'Name, father’s name, 10-digit mobile number, and DOB.',
                    },
                    {
                      icon: 'fa-book-open',
                      title: '2. Select Your Course',
                      desc: 'Pick DCA, ADCA, Tally, Web Dev, Coaching, or other tracks.',
                    },
                    {
                      icon: 'fa-whatsapp',
                      isBrand: true,
                      title: '3. Instant WhatsApp Confirmation',
                      desc: 'Formatted form opens directly with +91 92631 20049.',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="d-flex align-items-start gap-3 rounded-3 p-3"
                      style={{ background: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.12)' }}
                    >
                      <span
                        className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{
                          width: 34,
                          height: 34,
                          background: item.isBrand ? '#25D366' : 'rgba(253, 224, 71, 0.2)',
                          color: item.isBrand ? '#FFFFFF' : '#FDE047',
                          fontSize: '0.9rem',
                        }}
                      >
                        <i className={`${item.isBrand ? 'fab' : 'fas'} ${item.icon}`}></i>
                      </span>
                      <div>
                        <div className="fw-bold" style={{ fontSize: '0.88rem' }}>
                          {item.title}
                        </div>
                        <small style={{ color: '#DED7EC', fontSize: '0.78rem', lineHeight: 1.45 }}>
                          {item.desc}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="mt-4 pt-3 d-flex flex-column gap-2"
                style={{ borderTop: '1px solid rgba(255, 255, 255, 0.16)', fontSize: '0.82rem' }}
              >
                <div style={{ color: '#DED7EC' }}>
                  <i className="fab fa-whatsapp me-2" style={{ color: '#25D366' }}></i>
                  Admission Helpline: <strong className="text-white">+91 92631 20049</strong>
                </div>
                <Link
                  to="/admission"
                  className="text-decoration-none fw-bold"
                  style={{ color: '#FDE047', fontSize: '0.82rem' }}
                >
                  Need the full multi-step admission form? Open Full Form <i className="fas fa-arrow-right ms-1"></i>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Form / Confirmation Card */}
          <div className="col-lg-7">
            <div
              className="rounded-4 p-4 p-sm-5 h-100"
              style={{
                background: '#FFFFFF',
                border: '1.5px solid #C7B6DC',
                boxShadow: '0 14px 40px rgba(100, 38, 126, 0.1)',
              }}
            >
              {submittedData ? (
                <div className="text-center py-2">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: 72,
                      height: 72,
                      background: 'rgba(37, 211, 102, 0.14)',
                      color: '#25D366',
                      fontSize: '2.2rem',
                    }}
                  >
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <h2 className="h4 fw-800 mb-2" style={{ color: '#64267E' }}>
                    Ready to Send on WhatsApp!
                  </h2>
                  <p className="mb-4" style={{ color: '#9E95AD', fontSize: '0.9rem' }}>
                    {popupBlocked
                      ? 'Your browser blocked the automatic WhatsApp tab. Click the green button below to send your details to +91 92631 20049.'
                      : 'WhatsApp (+91 92631 20049) has been opened with your formatted admission details.'}
                  </p>

                  <div
                    className="rounded-4 p-3 p-sm-4 text-start mb-4"
                    style={{ background: 'rgba(222, 215, 236, 0.4)', border: '1px solid #C7B6DC' }}
                  >
                    <div
                      className="fw-800 text-uppercase mb-3"
                      style={{ color: '#74348F', fontSize: '0.74rem', letterSpacing: '1.2px' }}
                    >
                      Application Details Sent
                    </div>
                    <div className="d-flex flex-column gap-2" style={{ fontSize: '0.88rem' }}>
                      {[
                        ["Student's Name", submittedData.student_name],
                        ["Father's Name", submittedData.father_name],
                        ['Mobile Number', submittedData.mobile],
                        ['Date of Birth', formatDob(submittedData.dob)],
                        ['Selected Course', submittedData.course],
                      ].map(([label, val]) => (
                        <div key={label} className="d-flex justify-content-between gap-3 flex-wrap">
                          <span style={{ color: '#9E95AD', fontWeight: 600 }}>{label}:</span>
                          <span style={{ color: '#64267E', fontWeight: 800 }}>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn rounded-pill px-4 py-2 fw-bold"
                      style={{
                        background: '#25D366',
                        color: '#FFFFFF',
                        border: 'none',
                        boxShadow: '0 6px 18px rgba(37, 211, 102, 0.32)',
                      }}
                    >
                      <i className="fab fa-whatsapp me-2"></i>Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn rounded-pill px-4 py-2 fw-bold"
                      style={{
                        background: '#DED7EC',
                        color: '#74348F',
                        border: '1.5px solid #C7B6DC',
                      }}
                    >
                      <i className="fas fa-redo me-2"></i>New Application
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4 pb-3" style={{ borderBottom: '1px solid #DED7EC' }}>
                    <div>
                      <h2 className="h5 fw-800 mb-0" style={{ color: '#64267E' }}>
                        Student Details
                      </h2>
                      <small style={{ color: '#9E95AD' }}>All fields marked * are mandatory</small>
                    </div>
                    <span
                      className="rounded-pill px-3 py-1 fw-bold"
                      style={{ background: 'rgba(225, 29, 72, 0.08)', color: '#E11D48', fontSize: '0.75rem' }}
                    >
                      <i className="fab fa-whatsapp me-1" style={{ color: '#25D366' }}></i>WhatsApp Submission
                    </span>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-3 px-3 py-2 mb-3 fw-bold"
                      style={{
                        background: 'rgba(225, 29, 72, 0.08)',
                        border: '1px solid rgba(225, 29, 72, 0.35)',
                        color: '#E11D48',
                        fontSize: '0.86rem',
                      }}
                    >
                      <i className="fas fa-exclamation-circle me-2"></i>
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="student_name" className="new-adm-label">
                          <i className="fas fa-user me-1" style={{ color: '#74348F' }}></i>Student&apos;s Name *
                        </label>
                        <input
                          type="text"
                          id="student_name"
                          name="student_name"
                          className={`new-adm-input${fieldErrors.student_name ? ' new-adm-err' : ''}`}
                          value={formData.student_name}
                          onChange={(e) => updateField('student_name', e.target.value)}
                          placeholder="Enter student full name"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="father_name" className="new-adm-label">
                          <i className="fas fa-user-tie me-1" style={{ color: '#74348F' }}></i>Father&apos;s Name *
                        </label>
                        <input
                          type="text"
                          id="father_name"
                          name="father_name"
                          className={`new-adm-input${fieldErrors.father_name ? ' new-adm-err' : ''}`}
                          value={formData.father_name}
                          onChange={(e) => updateField('father_name', e.target.value)}
                          placeholder="Enter father's name"
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="mobile" className="new-adm-label">
                          <i className="fas fa-phone-alt me-1" style={{ color: '#E11D48' }}></i>Mobile Number *
                        </label>
                        <input
                          type="tel"
                          id="mobile"
                          name="mobile"
                          className={`new-adm-input${fieldErrors.mobile ? ' new-adm-err' : ''}`}
                          value={formData.mobile}
                          onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="10-digit mobile number"
                          maxLength={10}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="dob" className="new-adm-label">
                          <i className="fas fa-calendar-alt me-1" style={{ color: '#74348F' }}></i>Date of Birth *
                        </label>
                        <input
                          type="date"
                          id="dob"
                          name="dob"
                          max={todayIso}
                          className={`new-adm-input${fieldErrors.dob ? ' new-adm-err' : ''}`}
                          value={formData.dob}
                          onChange={(e) => updateField('dob', e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label htmlFor="course" className="new-adm-label">
                          <i className="fas fa-book-open me-1" style={{ color: '#74348F' }}></i>Select Course *
                        </label>
                        <select
                          id="course"
                          name="course"
                          className={`new-adm-input${fieldErrors.course ? ' new-adm-err' : ''}`}
                          value={formData.course}
                          onChange={(e) => updateField('course', e.target.value)}
                          required
                        >
                          {COURSE_OPTIONS.map((course) => (
                            <option key={course} value={course}>
                              {course}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-4 pt-2">
                      <button
                        type="submit"
                        className="btn w-100 rounded-pill py-3 fw-bold new-adm-submit"
                        style={{
                          background: 'linear-gradient(135deg, #E11D48, #74348F)',
                          color: '#FFFFFF',
                          border: 'none',
                          fontSize: '0.98rem',
                          boxShadow: '0 6px 22px rgba(225, 29, 72, 0.3)',
                        }}
                      >
                        <i className="fab fa-whatsapp me-2"></i>Submit &amp; Send on WhatsApp
                      </button>
                      <div className="text-center mt-2" style={{ fontSize: '0.76rem', color: '#9E95AD' }}>
                        Your form details will open in WhatsApp to send to <strong>+91 92631 20049</strong>.
                      </div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
