import { useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const WHATSAPP_NO = '919263120049';

const MAP_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3585.4280947562797!2d85.47792357519222!3d26.019545477190835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed0c556c5fd9dd%3A0x20c0b56190995871!2sZenith%20Computer%20Classes!5e0!3m2!1sen!2sin!4v1781708439272!5m2!1sen!2sin';

const TOPICS = [
  'Course Admission Enquiry',
  'Coaching Classes (7th – 12th)',
  'Computer Training & Fee Details',
  'Career Consultancy',
  'Student Services Help',
  'General Question',
];

const CONTACT_CARDS = [
  {
    icon: 'fa-map-marker-alt',
    title: 'Visit Campus',
    detail: 'Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar',
    sub: 'Walk-in inquiries & campus demo classes welcome',
    color: '#74348F',
  },
  {
    icon: 'fa-phone-alt',
    title: 'Call / WhatsApp',
    detail: '+91 92631 20049',
    sub: 'Direct support on call & WhatsApp',
    href: `tel:+${WHATSAPP_NO}`,
    color: '#E11D48',
  },
  {
    icon: 'fa-envelope',
    title: 'Email Us',
    detail: 'info@zenithacademy.com',
    sub: 'Reach us for official & academic queries',
    href: 'mailto:info@zenithacademy.com',
    color: '#64267E',
  },
  {
    icon: 'fa-clock',
    title: 'Office Timings',
    detail: 'Mon – Sat: 7:00 AM – 8:00 PM',
    sub: 'Sunday Closed',
    color: '#7C3899',
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);

  const setField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    const missing = [];

    if (!form.name.trim()) {
      errors.name = true;
      missing.push('Full Name');
    }
    if (!/^\d{10}$/.test(form.mobile.trim())) {
      errors.mobile = true;
      missing.push('valid 10-digit Mobile Number');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = true;
      missing.push('valid Email Address');
    }
    if (!form.message.trim()) {
      errors.message = true;
      missing.push('Message');
    }

    setFieldErrors(errors);
    if (missing.length > 0) {
      setError(`Please enter ${missing.join(', ')}.`);
      return;
    }

    setError('');
    const lines = [
      '*Contact Us Message — Zenith Computer Academy*',
      '',
      `- *Name:* ${form.name.trim()}`,
      `- *Mobile:* ${form.mobile.trim()}`,
      `- *Email:* ${form.email.trim()}`,
      `- *Subject:* ${form.topic}`,
      `- *Message:* ${form.message.trim()}`,
    ];

    const waUrl = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(lines.join('\n'))}`;
    const popup = window.open(waUrl, '_blank');
    setPopupBlocked(!popup);
    setSentUrl(waUrl);
  };

  const handleReset = () => {
    setSentUrl('');
    setPopupBlocked(false);
    setFieldErrors({});
    setError('');
    setForm({
      name: '',
      mobile: '',
      email: '',
      topic: TOPICS[0],
      message: '',
    });
  };

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      <style>{`
        .cnt-card {
          transition: transform 0.24s ease, box-shadow 0.24s ease;
        }
        .cnt-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(100, 38, 126, 0.12) !important;
        }
        .cnt-input {
          width: 100%;
          padding: 11px 14px;
          border: 1.5px solid #C7B6DC;
          border-radius: 10px;
          font-size: 0.92rem;
          color: #64267E;
          background: #FFFFFF;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .cnt-input::placeholder {
          color: #9E95AD;
        }
        .cnt-input:focus {
          border-color: #74348F;
          box-shadow: 0 0 0 3px rgba(116, 52, 143, 0.15);
        }
        .cnt-input.cnt-err {
          border-color: #E11D48;
          background: rgba(225, 29, 72, 0.03);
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
          <div className="text-center mx-auto" style={{ maxWidth: 660 }}>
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
              <i className="fas fa-headset" style={{ color: '#E11D48' }}></i>
              Get In Touch
            </span>

            <h1 className="fw-800 mb-3" style={{ color: '#64267E', fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)' }}>
              Contact <span style={{ color: '#E11D48' }}>Zenith Academy</span>
            </h1>

            <p className="mb-0" style={{ color: '#6B2D86', fontSize: '1rem', lineHeight: 1.7 }}>
              Have questions about batches, course fees, admissions, or career consultancy? Reach out directly by phone, WhatsApp, or campus visit.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════ CONTACT INFO CARDS ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="row g-4 mb-5">
            {CONTACT_CARDS.map((card) => (
              <div key={card.title} className="col-md-6 col-lg-3">
                <div
                  className="cnt-card rounded-4 p-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1.5px solid #DED7EC',
                    boxShadow: '0 6px 22px rgba(100, 38, 126, 0.06)',
                  }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: 50,
                      height: 50,
                      background: `${card.color}16`,
                      color: card.color,
                      fontSize: '1.25rem',
                    }}
                  >
                    <i className={`fas ${card.icon}`}></i>
                  </div>
                  <h2 className="h6 fw-800 mb-1" style={{ color: '#64267E' }}>
                    {card.title}
                  </h2>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="d-block fw-700 text-decoration-none mb-1"
                      style={{ color: card.color, fontSize: '0.92rem' }}
                    >
                      {card.detail}
                    </a>
                  ) : (
                    <div className="fw-700 mb-1" style={{ color: '#64267E', fontSize: '0.92rem' }}>
                      {card.detail}
                    </div>
                  )}
                  <small style={{ color: '#9E95AD', fontSize: '0.8rem' }}>{card.sub}</small>
                </div>
              </div>
            ))}
          </div>

          {/* ═══════════ CONTACT FORM & MAP ═══════════ */}
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div
                className="rounded-4 p-4 p-sm-5 h-100"
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid #C7B6DC',
                  boxShadow: '0 12px 36px rgba(100, 38, 126, 0.08)',
                }}
              >
                {sentUrl ? (
                  <div className="text-center py-4">
                    <div
                      className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{
                        width: 68,
                        height: 68,
                        background: 'rgba(37, 211, 102, 0.14)',
                        color: '#25D366',
                        fontSize: '2rem',
                      }}
                    >
                      <i className="fab fa-whatsapp"></i>
                    </div>
                    <h3 className="h4 fw-800 mb-2" style={{ color: '#64267E' }}>
                      Message Ready on WhatsApp!
                    </h3>
                    <p className="mb-4" style={{ color: '#9E95AD', fontSize: '0.9rem' }}>
                      {popupBlocked
                        ? 'Your browser blocked opening WhatsApp automatically. Click below to send your message to +91 92631 20049.'
                        : 'WhatsApp (+91 92631 20049) has been opened with your inquiry message.'}
                    </p>
                    <div className="d-flex justify-content-center gap-2 flex-wrap">
                      <a
                        href={sentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn rounded-pill px-4 py-2 fw-bold"
                        style={{ background: '#25D366', color: '#FFFFFF', border: 'none' }}
                      >
                        <i className="fab fa-whatsapp me-2"></i>Open WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="btn rounded-pill px-4 py-2 fw-bold"
                        style={{ background: '#DED7EC', color: '#74348F', border: '1.5px solid #C7B6DC' }}
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="mb-4 pb-3" style={{ borderBottom: '1px solid #DED7EC' }}>
                      <h2 className="h4 fw-800 mb-1" style={{ color: '#64267E' }}>
                        Send Us a Message
                      </h2>
                      <p className="mb-0" style={{ color: '#9E95AD', fontSize: '0.88rem' }}>
                        Fill out the form below to message our team directly on WhatsApp (+91 92631 20049)
                      </p>
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-3 px-3 py-2 mb-3 fw-bold"
                        style={{
                          background: 'rgba(225, 29, 72, 0.08)',
                          border: '1px solid rgba(225, 29, 72, 0.35)',
                          color: '#E11D48',
                          fontSize: '0.85rem',
                        }}
                      >
                        <i className="fas fa-exclamation-circle me-2"></i>
                        {error}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate>
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.8rem' }}>
                            Full Name *
                          </label>
                          <input
                            type="text"
                            className={`cnt-input${fieldErrors.name ? ' cnt-err' : ''}`}
                            value={form.name}
                            onChange={(e) => setField('name', e.target.value)}
                            placeholder="Your full name"
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.8rem' }}>
                            Mobile Number *
                          </label>
                          <input
                            type="tel"
                            maxLength={10}
                            className={`cnt-input${fieldErrors.mobile ? ' cnt-err' : ''}`}
                            value={form.mobile}
                            onChange={(e) => setField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
                            placeholder="10-digit mobile number"
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.8rem' }}>
                            Email Address *
                          </label>
                          <input
                            type="email"
                            className={`cnt-input${fieldErrors.email ? ' cnt-err' : ''}`}
                            value={form.email}
                            onChange={(e) => setField('email', e.target.value)}
                            placeholder="you@example.com"
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.8rem' }}>
                            Inquiry Subject
                          </label>
                          <select
                            className="cnt-input"
                            value={form.topic}
                            onChange={(e) => setField('topic', e.target.value)}
                          >
                            {TOPICS.map((topic) => (
                              <option key={topic} value={topic}>
                                {topic}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="col-12">
                          <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.8rem' }}>
                            Message *
                          </label>
                          <textarea
                            rows={4}
                            className={`cnt-input${fieldErrors.message ? ' cnt-err' : ''}`}
                            value={form.message}
                            onChange={(e) => setField('message', e.target.value)}
                            placeholder="Write your query about courses, timings, fees, or admission..."
                            style={{ resize: 'vertical' }}
                            required
                          />
                        </div>
                        <div className="col-12 pt-1">
                          <button
                            type="submit"
                            className="btn w-100 rounded-pill py-3 fw-bold"
                            style={{
                              background: 'linear-gradient(135deg, #E11D48, #74348F)',
                              color: '#FFFFFF',
                              border: 'none',
                              boxShadow: '0 6px 20px rgba(225, 29, 72, 0.28)',
                            }}
                          >
                            <i className="fab fa-whatsapp me-2"></i>Send Message on WhatsApp
                          </button>
                        </div>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="rounded-4 overflow-hidden h-100 d-flex flex-column"
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid #C7B6DC',
                  boxShadow: '0 12px 36px rgba(100, 38, 126, 0.08)',
                }}
              >
                <iframe
                  src={MAP_EMBED_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 380, flex: 1 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Zenith Computer Classes Location"
                />
                <div
                  className="p-3 p-sm-4 d-flex flex-wrap align-items-center justify-content-between gap-2"
                  style={{ background: 'rgba(222, 215, 236, 0.45)', borderTop: '1px solid #C7B6DC' }}
                >
                  <div>
                    <div className="fw-800" style={{ color: '#64267E', fontSize: '0.92rem' }}>
                      Zenith Computer Academy
                    </div>
                    <small style={{ color: '#9E95AD' }}>Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar</small>
                  </div>
                  <div className="d-flex gap-2">
                    <a
                      href={`https://wa.me/${WHATSAPP_NO}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm rounded-pill px-3 py-2 fw-bold"
                      style={{ background: '#25D366', color: '#FFFFFF', border: 'none' }}
                    >
                      <i className="fab fa-whatsapp me-1"></i>WhatsApp
                    </a>
                    <Link
                      to="/admission"
                      className="btn btn-sm rounded-pill px-3 py-2 fw-bold"
                      style={{ background: '#74348F', color: '#FFFFFF', border: 'none' }}
                    >
                      Apply Online
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
