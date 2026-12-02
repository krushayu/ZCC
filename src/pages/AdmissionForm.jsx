import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import coursesData from '../data/courses.json';

// ── GOOGLE APPS SCRIPT WEB APP URL ──
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzpkXbyfuta1b7PZ91kYt8e2U84PHy9rpaeQxet9kLOhitXjL0sGtcV6FTrWdN6nY9D6g/exec';

const WHATSAPP_NO = '919263120049';

const GENDERS = ['Male', 'Female', 'Other'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Not Known'];
const QUALIFICATIONS = [
  'Below Matriculation',
  'Matriculation (10th)',
  'Intermediate (12th)',
  'Graduation',
  'Post Graduation',
  'Other',
];

function findCourseMatch(query) {
  if (!query) return null;
  const normalized = query.trim().toLowerCase();
  return (
    coursesData.find(
      (c) =>
        c.id.toLowerCase() === normalized ||
        c.title.toLowerCase() === normalized ||
        c.fullTitle.toLowerCase() === normalized
    ) ||
    coursesData.find(
      (c) =>
        c.title.toLowerCase().includes(normalized) ||
        normalized.includes(c.title.toLowerCase()) ||
        c.fullTitle.toLowerCase().includes(normalized)
    ) ||
    null
  );
}

function generateAdmissionId(serial) {
  const year = new Date().getFullYear();
  const padded = String(serial).padStart(3, '0');
  return `${year}_STU_${padded}`;
}

function getNextSerial() {
  const key = `zenith_admission_serial_${new Date().getFullYear()}`;
  const current = parseInt(localStorage.getItem(key) || '0', 10);
  const next = current + 1;
  localStorage.setItem(key, next);
  return next;
}

function buildInitialForm(courseParam) {
  const matchedCourse = findCourseMatch(courseParam);
  return {
    student_name: '',
    father_name: '',
    mother_name: '',
    dob: '',
    gender: '',
    blood_group: '',
    qualification: '',
    school_college: '',
    mobile: '',
    alt_mobile: '',
    email: '',
    admission_date: new Date().toISOString().split('T')[0],
    address: '',
    city: '',
    state: 'Jharkhand',
    pincode: '',
    course: matchedCourse ? matchedCourse.title : courseParam || '',
    fee_total: matchedCourse ? matchedCourse.totalFee : '',
  };
}

function buildWhatsAppMessage({ form, courseDetails, admissionId, submittedAt }) {
  const shortTitle = courseDetails?.title?.trim();
  const fullTitle = courseDetails?.fullTitle?.trim();
  const courseName = courseDetails
    ? shortTitle && fullTitle && shortTitle.toLowerCase() !== fullTitle.toLowerCase()
      ? `${shortTitle} — ${fullTitle}`
      : fullTitle || shortTitle || form.course.trim()
    : form.course.trim();
  const coursePrice = (courseDetails ? courseDetails.totalFee : form.fee_total)?.trim();

  const lines = [
    '*New Admission Application — Zenith Computer Academy*',
    '',
    `*Admission ID:* ${admissionId}`,
    `*Course Name:* ${courseName}`,
    ...(coursePrice ? [`*Course Price:* ${coursePrice}`] : []),
    '',
    '*Student Details*',
    `- *Student Name:* ${form.student_name.trim()}`,
    `- *Father's Name:* ${form.father_name.trim()}`,
    `- *Mother's Name:* ${form.mother_name.trim()}`,
    `- *Date of Birth:* ${form.dob}`,
    `- *Gender:* ${form.gender}`,
    ...(form.blood_group ? [`- *Blood Group:* ${form.blood_group}`] : []),
    `- *Qualification:* ${form.qualification}`,
    `- *School / College:* ${form.school_college.trim()}`,
    '',
    '*Contact & Address Details*',
    `- *Mobile Number:* ${form.mobile.trim()}`,
    ...(form.alt_mobile.trim() ? [`- *Alternate Mobile:* ${form.alt_mobile.trim()}`] : []),
    `- *Email Address:* ${form.email.trim()}`,
    `- *Address:* ${form.address.trim()}`,
    `- *City:* ${form.city.trim()}`,
    `- *State:* ${form.state.trim()}`,
    `- *PIN Code:* ${form.pincode.trim()}`,
    `- *Admission Date:* ${form.admission_date}`,
    `- *Submitted At:* ${submittedAt}`,
    '',
    'Please confirm my admission. Thank you!',
  ];

  return lines.join('\n');
}

export default function AdmissionForm() {
  const [searchParams] = useSearchParams();
  const courseParam = searchParams.get('course') || '';

  return <AdmissionFormContent key={courseParam || 'default'} courseParam={courseParam} />;
}

function AdmissionFormContent({ courseParam }) {
  const [form, setForm] = useState(() => buildInitialForm(courseParam));
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [admissionId, setAdmissionId] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

  const selectedCourse = findCourseMatch(form.course);

  const set = (field, val) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: val };
      if (field === 'course') {
        const matched = findCourseMatch(val);
        updated.fee_total = matched ? matched.totalFee : '';
      }
      return updated;
    });
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (error) setError('');
  };

  const validateStep = (targetStep) => {
    const errors = {};
    const messages = [];

    if (targetStep === 1) {
      if (!form.student_name.trim()) {
        errors.student_name = true;
        messages.push("Student's Full Name");
      }
      if (!form.father_name.trim()) {
        errors.father_name = true;
        messages.push("Father's Name");
      }
      if (!form.mother_name.trim()) {
        errors.mother_name = true;
        messages.push("Mother's Name");
      }
      if (!form.dob.trim()) {
        errors.dob = true;
        messages.push('Date of Birth');
      }
      if (!form.gender.trim()) {
        errors.gender = true;
        messages.push('Gender');
      }
      if (!form.qualification.trim()) {
        errors.qualification = true;
        messages.push('Highest Qualification');
      }
      if (!form.school_college.trim()) {
        errors.school_college = true;
        messages.push('School / College Name');
      }
    }

    if (targetStep === 2) {
      const mobileDigits = form.mobile.trim();
      if (!/^\d{10}$/.test(mobileDigits)) {
        errors.mobile = true;
        messages.push('valid 10-digit Mobile Number');
      }
      if (form.alt_mobile.trim() && !/^\d{10}$/.test(form.alt_mobile.trim())) {
        errors.alt_mobile = true;
        messages.push('valid 10-digit Alternate Mobile');
      }
      const emailVal = form.email.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errors.email = true;
        messages.push('valid Email Address');
      }
      if (!form.admission_date.trim()) {
        errors.admission_date = true;
        messages.push('Admission Date');
      }
      if (!form.address.trim()) {
        errors.address = true;
        messages.push('Full Address');
      }
      if (!form.city.trim()) {
        errors.city = true;
        messages.push('City');
      }
      if (!form.state.trim()) {
        errors.state = true;
        messages.push('State');
      }
      if (!/^\d{6}$/.test(form.pincode.trim())) {
        errors.pincode = true;
        messages.push('valid 6-digit PIN Code');
      }
    }

    if (targetStep === 3) {
      if (!form.course.trim()) {
        errors.course = true;
        messages.push('Course Selection');
      }
    }

    setFieldErrors(errors);

    if (messages.length > 0) {
      setError(`Please fill all required details: ${messages.join(', ')}.`);
      return false;
    }

    setError('');
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(3, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevious = () => {
    setError('');
    setFieldErrors({});
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (loading) return;
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!validateStep(3)) return;

    setLoading(true);
    setError('');

    const serial = getNextSerial();
    const admId = generateAdmissionId(serial);
    const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    setAdmissionId(admId);

    const courseDetails = findCourseMatch(form.course);
    const payload = {
      ...form,
      course: courseDetails ? courseDetails.fullTitle : form.course,
      fee_total: courseDetails ? courseDetails.totalFee : form.fee_total,
      batch_time: '',
      mode: courseDetails ? courseDetails.mode : '',
      fee_paid: '',
      fee_due: '',
      payment_mode: '',
      payment_ref: '',
      remarks: '',
      admission_id: admId,
      submitted_at: submittedAt,
    };

    const msg = buildWhatsAppMessage({
      form,
      courseDetails,
      admissionId: admId,
      submittedAt,
    });
    const waUrl = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`;
    setWhatsappUrl(waUrl);

    const sheetRequest = fetch(SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // no-cors won't return body; sheet submission still completes
    });

    const popup = window.open(waUrl, '_blank');
    setPopupBlocked(!popup);

    await sheetRequest;

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <SuccessScreen
        admissionId={admissionId}
        form={form}
        selectedCourse={selectedCourse}
        whatsappUrl={whatsappUrl}
        popupBlocked={popupBlocked}
      />
    );
  }

  return (
    <>
      <style>{`
        .adm-input {
          width: 100%;
          padding: 11px 14px;
          border: 1.5px solid #C7B6DC;
          border-radius: 10px;
          font-size: 0.9rem;
          color: #64267E;
          outline: none;
          background: #FFFFFF;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: 'Ek Mukta', 'Segoe UI', system-ui, sans-serif;
        }
        .adm-input::placeholder {
          color: #9E95AD;
        }
        .adm-input:focus {
          border-color: #74348F;
          box-shadow: 0 0 0 3px rgba(116, 52, 143, 0.16);
        }
        .adm-input.adm-error {
          border-color: #E11D48;
          background: rgba(225, 29, 72, 0.03);
          box-shadow: 0 0 0 3px rgba(225, 29, 72, 0.12);
        }
        .adm-label {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          color: #64267E;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .adm-optional {
          color: #9E95AD;
          font-weight: 600;
          text-transform: none;
          letter-spacing: 0;
        }
        .adm-section-title {
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #E11D48;
          padding-bottom: 10px;
          margin-bottom: 18px;
          border-bottom: 2px solid #DED7EC;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .step-btn {
          padding: 11px 26px;
          border: none;
          border-radius: 50px;
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Ek Mukta', 'Segoe UI', system-ui, sans-serif;
        }
        .step-btn:hover:not(:disabled) {
          transform: translateY(-1px);
        }
        .step-label {
          font-size: 0.7rem;
          font-weight: 700;
          white-space: nowrap;
        }
        .step-connector {
          width: 72px;
          height: 2px;
          margin: 0 6px 20px;
          transition: background 0.3s;
        }
        @media (max-width: 576px) {
          .step-label { display: none; }
          .step-connector { width: 36px; margin: 0 4px 0; }
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .step-panel { animation: fadeSlide 0.3s ease both; }
      `}</style>

      <main
        style={{
          minHeight: '100vh',
          background: '#FFFFFF',
          fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
          padding: '32px 16px 56px',
        }}
      >
        <div style={{ maxWidth: 860, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 18px',
                borderRadius: 50,
                background: '#DED7EC',
                border: '1px solid #C7B6DC',
                color: '#74348F',
                fontSize: '0.75rem',
                fontWeight: 800,
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              🎓 Enrollment Form {new Date().getFullYear()}
            </div>
            <h1 style={{ fontSize: 'clamp(1.55rem, 3vw, 2.05rem)', fontWeight: 800, color: '#64267E', margin: '0 0 6px' }}>
              Enroll in{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #74348F, #E11D48)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {selectedCourse ? selectedCourse.fullTitle : form.course || 'a Course'}
              </span>
            </h1>
            <p style={{ color: '#9E95AD', fontSize: '0.9rem', margin: 0 }}>
              Complete all 3 steps below. All starred (<span style={{ color: '#E11D48', fontWeight: 700 }}>*</span>) fields are mandatory.
            </p>
          </div>

          {/* Pre-selected Course Highlight Banner */}
          {selectedCourse && (
            <div
              className="rounded-4 p-3 p-sm-4 mb-4"
              style={{
                background: 'linear-gradient(135deg, rgba(222,215,236,0.55), #FFFFFF)',
                border: `1.5px solid #C7B6DC`,
                boxShadow: '0 6px 24px rgba(100,38,126,0.07)',
              }}
            >
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                    style={{
                      width: 50,
                      height: 50,
                      background: `linear-gradient(135deg, ${selectedCourse.color}, #7C3899)`,
                      color: '#FFFFFF',
                      fontSize: '1.3rem',
                    }}
                  >
                    <i className={`fas ${selectedCourse.icon}`}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#E11D48', letterSpacing: '1px', textTransform: 'uppercase' }}>
                      Selected Course
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#64267E' }}>
                      {selectedCourse.fullTitle}
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <span className="rounded-pill px-3 py-1" style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', color: '#74348F', fontSize: '0.78rem', fontWeight: 700 }}>
                    <i className="fas fa-clock me-1"></i>{selectedCourse.duration}
                  </span>
                  <span className="rounded-pill px-3 py-1" style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', color: '#64267E', fontSize: '0.78rem', fontWeight: 700 }}>
                    <i className="fas fa-tag me-1" style={{ color: '#E11D48' }}></i>{selectedCourse.totalFee}
                  </span>
                  <span className="rounded-pill px-3 py-1" style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', color: '#74348F', fontSize: '0.78rem', fontWeight: 700 }}>
                    {selectedCourse.level}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Step Indicator */}
          <StepIndicator step={step} />

          {/* Card */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 20,
              boxShadow: '0 14px 44px rgba(100,38,126,0.1)',
              border: '1.5px solid #C7B6DC',
              overflow: 'hidden',
              marginTop: 22,
            }}
          >
            <div style={{ padding: '28px 28px 24px' }}>
              {error && (
                <div
                  role="alert"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    marginBottom: 20,
                    background: 'rgba(225,29,72,0.08)',
                    border: '1px solid rgba(225,29,72,0.35)',
                    color: '#E11D48',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                  }}
                >
                  <i className="fas fa-exclamation-circle me-2"></i>
                  {error}
                </div>
              )}

              {step === 1 && <StepPersonal form={form} set={set} fieldErrors={fieldErrors} />}
              {step === 2 && <StepContact form={form} set={set} fieldErrors={fieldErrors} />}
              {step === 3 && (
                <StepCourseAndConfirm
                  form={form}
                  set={set}
                  fieldErrors={fieldErrors}
                  selectedCourse={selectedCourse}
                />
              )}
            </div>

            {/* Navigation */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '18px 28px',
                borderTop: '1px solid #DED7EC',
                background: 'rgba(222,215,236,0.42)',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                className="step-btn"
                onClick={handlePrevious}
                style={{
                  background: step === 1 ? 'transparent' : '#FFFFFF',
                  color: '#74348F',
                  border: '1.5px solid #C7B6DC',
                  visibility: step === 1 ? 'hidden' : 'visible',
                }}
              >
                ← Previous
              </button>

              <span style={{ fontSize: '0.8rem', color: '#9E95AD', fontWeight: 700 }}>
                Step {step} of 3
              </span>

              {step < 3 ? (
                <button
                  type="button"
                  className="step-btn"
                  onClick={handleNext}
                  style={{
                    background: 'linear-gradient(135deg, #74348F, #64267E)',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 18px rgba(116,52,143,0.3)',
                  }}
                >
                  Next →
                </button>
              ) : (
                <button
                  type="button"
                  className="step-btn"
                  disabled={loading}
                  onClick={handleSubmit}
                  style={{
                    background: 'linear-gradient(135deg, #E11D48, #74348F)',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 22px rgba(225,29,72,0.35)',
                    opacity: loading ? 0.75 : 1,
                  }}
                >
                  {loading ? '⏳ Submitting...' : '🎓 Submit Application'}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function StepIndicator({ step }) {
  const steps = ['Personal Info', 'Contact & Address', 'Course & Submit'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {steps.map((label, i) => {
        const num = i + 1;
        const active = step === num;
        const done = step > num;
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  background: done
                    ? '#74348F'
                    : active
                      ? 'linear-gradient(135deg, #E11D48, #74348F)'
                      : '#DED7EC',
                  color: done || active ? '#FFFFFF' : '#9E95AD',
                  boxShadow: active ? '0 4px 14px rgba(225,29,72,0.3)' : 'none',
                  transition: 'all 0.3s',
                }}
              >
                {done ? '✓' : num}
              </div>
              <span className="step-label" style={{ color: active ? '#E11D48' : done ? '#74348F' : '#9E95AD' }}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className="step-connector"
                style={{ background: done ? '#74348F' : '#DED7EC' }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function Field({ label, optional, children }) {
  return (
    <div>
      <label className="adm-label">
        {label}
        {optional && <span className="adm-optional"> (Optional)</span>}
      </label>
      {children}
    </div>
  );
}

function StepPersonal({ form, set, fieldErrors }) {
  return (
    <div className="step-panel">
      <div className="adm-section-title">
        <span>👤</span> Personal Information
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        <Field label="Student's Full Name *">
          <input
            className={`adm-input${fieldErrors.student_name ? ' adm-error' : ''}`}
            required
            value={form.student_name}
            onChange={(e) => set('student_name', e.target.value)}
            placeholder="Enter full name"
          />
        </Field>
        <Field label="Father's Name *">
          <input
            className={`adm-input${fieldErrors.father_name ? ' adm-error' : ''}`}
            required
            value={form.father_name}
            onChange={(e) => set('father_name', e.target.value)}
            placeholder="Father's full name"
          />
        </Field>
        <Field label="Mother's Name *">
          <input
            className={`adm-input${fieldErrors.mother_name ? ' adm-error' : ''}`}
            required
            value={form.mother_name}
            onChange={(e) => set('mother_name', e.target.value)}
            placeholder="Mother's full name"
          />
        </Field>
        <Field label="Date of Birth *">
          <input
            className={`adm-input${fieldErrors.dob ? ' adm-error' : ''}`}
            type="date"
            required
            value={form.dob}
            onChange={(e) => set('dob', e.target.value)}
          />
        </Field>
        <Field label="Gender *">
          <select
            className={`adm-input${fieldErrors.gender ? ' adm-error' : ''}`}
            required
            value={form.gender}
            onChange={(e) => set('gender', e.target.value)}
          >
            <option value="">Select Gender</option>
            {GENDERS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </Field>
        <Field label="Blood Group" optional>
          <select
            className="adm-input"
            value={form.blood_group}
            onChange={(e) => set('blood_group', e.target.value)}
          >
            <option value="">Select Blood Group</option>
            {BLOOD_GROUPS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Highest Qualification *">
          <select
            className={`adm-input${fieldErrors.qualification ? ' adm-error' : ''}`}
            required
            value={form.qualification}
            onChange={(e) => set('qualification', e.target.value)}
          >
            <option value="">Select Qualification</option>
            {QUALIFICATIONS.map((q) => (
              <option key={q}>{q}</option>
            ))}
          </select>
        </Field>
        <Field label="School / College Name *">
          <input
            className={`adm-input${fieldErrors.school_college ? ' adm-error' : ''}`}
            required
            value={form.school_college}
            onChange={(e) => set('school_college', e.target.value)}
            placeholder="Last attended institution"
          />
        </Field>
      </div>
    </div>
  );
}

function StepContact({ form, set, fieldErrors }) {
  return (
    <div className="step-panel">
      <div className="adm-section-title">
        <span>📞</span> Contact & Address
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        <Field label="Mobile Number *">
          <input
            className={`adm-input${fieldErrors.mobile ? ' adm-error' : ''}`}
            type="tel"
            required
            value={form.mobile}
            onChange={(e) => set('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            maxLength={10}
          />
        </Field>
        <Field label="Alternate Mobile" optional>
          <input
            className={`adm-input${fieldErrors.alt_mobile ? ' adm-error' : ''}`}
            type="tel"
            value={form.alt_mobile}
            onChange={(e) => set('alt_mobile', e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit optional mobile"
            maxLength={10}
          />
        </Field>
        <Field label="Email Address *">
          <input
            className={`adm-input${fieldErrors.email ? ' adm-error' : ''}`}
            type="email"
            required
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="student@email.com"
          />
        </Field>
        <Field label="Admission Date *">
          <input
            className={`adm-input${fieldErrors.admission_date ? ' adm-error' : ''}`}
            type="date"
            required
            value={form.admission_date}
            onChange={(e) => set('admission_date', e.target.value)}
          />
        </Field>
        <div style={{ gridColumn: '1 / -1' }}>
          <Field label="Full Address *">
            <textarea
              className={`adm-input${fieldErrors.address ? ' adm-error' : ''}`}
              required
              value={form.address}
              onChange={(e) => set('address', e.target.value)}
              placeholder="House No., Street, Locality..."
              rows={2}
              style={{ resize: 'vertical' }}
            />
          </Field>
        </div>
        <Field label="City *">
          <input
            className={`adm-input${fieldErrors.city ? ' adm-error' : ''}`}
            required
            value={form.city}
            onChange={(e) => set('city', e.target.value)}
            placeholder="City"
          />
        </Field>
        <Field label="State *">
          <input
            className={`adm-input${fieldErrors.state ? ' adm-error' : ''}`}
            required
            value={form.state}
            onChange={(e) => set('state', e.target.value)}
            placeholder="State"
          />
        </Field>
        <Field label="PIN Code *">
          <input
            className={`adm-input${fieldErrors.pincode ? ' adm-error' : ''}`}
            required
            value={form.pincode}
            onChange={(e) => set('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="6-digit PIN"
            maxLength={6}
          />
        </Field>
      </div>
    </div>
  );
}

function StepCourseAndConfirm({ form, set, fieldErrors, selectedCourse }) {
  return (
    <div className="step-panel">
      <div className="adm-section-title">
        <span>🎓</span> Course Details & Confirmation
      </div>

      <div className="mb-4">
        <Field label="Select Course *">
          <select
            className={`adm-input${fieldErrors.course ? ' adm-error' : ''}`}
            required
            value={selectedCourse ? selectedCourse.title : form.course}
            onChange={(e) => set('course', e.target.value)}
          >
            <option value="">-- Select a Course --</option>
            {coursesData.map((c) => (
              <option key={c.id} value={c.title}>
                {c.title} — {c.fullTitle} ({c.duration})
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Auto-populated Basic Course Details */}
      {selectedCourse && (
        <div
          className="rounded-4 p-3 p-sm-4 mb-4"
          style={{
            background: '#FFFFFF',
            border: '1.5px solid #C7B6DC',
            boxShadow: '0 4px 18px rgba(100,38,126,0.06)',
          }}
        >
          <div className="d-flex align-items-center gap-3 mb-3">
            <div
              className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
              style={{
                width: 44,
                height: 44,
                background: `${selectedCourse.color}18`,
                color: selectedCourse.color,
                fontSize: '1.2rem',
              }}
            >
              <i className={`fas ${selectedCourse.icon}`}></i>
            </div>
            <div>
              <h5 className="fw-800 mb-0" style={{ color: '#64267E', fontSize: '1rem' }}>
                {selectedCourse.fullTitle}
              </h5>
              <small style={{ color: '#9E95AD', fontSize: '0.78rem' }}>{selectedCourse.description}</small>
            </div>
          </div>

          <div className="row g-2">
            {[
              { icon: 'fa-clock', label: 'Duration', val: selectedCourse.duration },
              { icon: 'fa-layer-group', label: 'Level', val: selectedCourse.level },
              { icon: 'fa-money-bill', label: 'Monthly Fee', val: selectedCourse.fee },
              { icon: 'fa-tag', label: 'Total Fee', val: selectedCourse.totalFee },
              { icon: 'fa-language', label: 'Language', val: selectedCourse.language },
              { icon: 'fa-users', label: 'Batch Size', val: selectedCourse.seats },
              { icon: 'fa-certificate', label: 'Certification', val: selectedCourse.certification, full: true },
            ].map((item) => (
              <div key={item.label} className={item.full ? 'col-12' : 'col-6 col-md-4'}>
                <div
                  className="rounded-3 p-2 h-100"
                  style={{ background: 'rgba(222,215,236,0.35)', border: '1px solid #DED7EC' }}
                >
                  <small style={{ color: '#9E95AD', fontSize: '0.68rem', display: 'block' }}>
                    <i className={`fas ${item.icon} me-1`} style={{ color: selectedCourse.color }}></i>
                    {item.label}
                  </small>
                  <span style={{ color: '#64267E', fontWeight: 700, fontSize: '0.82rem' }}>{item.val}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Application Summary Preview */}
      <div
        style={{
          padding: '16px 20px',
          borderRadius: 14,
          background: 'rgba(222,215,236,0.45)',
          border: '1px solid #C7B6DC',
        }}
      >
        <div
          style={{
            fontSize: '0.72rem',
            fontWeight: 800,
            color: '#74348F',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            marginBottom: 12,
          }}
        >
          📋 Application Summary
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '8px 20px', fontSize: '0.84rem' }}>
          {[
            ['Student Name', form.student_name || '—'],
            ['Father Name', form.father_name || '—'],
            ['Mother Name', form.mother_name || '—'],
            ['Qualification', form.qualification || '—'],
            ['Mobile', form.mobile || '—'],
            ['Email', form.email || '—'],
            ['City', `${form.city || '—'}, ${form.state || ''}`],
            ['Course', selectedCourse ? selectedCourse.fullTitle : form.course || '—'],
            ['Duration', selectedCourse ? selectedCourse.duration : '—'],
            ['Total Fee', selectedCourse ? selectedCourse.totalFee : '—'],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', gap: 6 }}>
              <span style={{ color: '#9E95AD', fontWeight: 600, minWidth: 96 }}>{k}:</span>
              <span style={{ color: '#64267E', fontWeight: 700, wordBreak: 'break-word' }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SuccessScreen({ admissionId, form, selectedCourse, whatsappUrl, popupBlocked }) {
  const courseName = selectedCourse ? selectedCourse.fullTitle : form.course;
  const coursePrice = selectedCourse ? selectedCourse.totalFee : form.fee_total;
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #64267E, #6B2D86, #7C3899)',
        fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
        padding: 20,
      }}
    >
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: 24,
          padding: '44px 36px',
          maxWidth: 520,
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 40px 80px rgba(40,10,55,0.4)',
        }}
      >
        <div style={{ fontSize: '4rem', marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontWeight: 800, fontSize: '1.6rem', color: '#64267E', marginBottom: 8 }}>
          Application Submitted!
        </h2>
        <p style={{ color: '#9E95AD', fontSize: '0.9rem', marginBottom: 24 }}>
          Your enrollment form has been received successfully.
        </p>

        <div
          style={{
            padding: '20px 24px',
            borderRadius: 16,
            marginBottom: 24,
            background: 'rgba(222,215,236,0.45)',
            border: '2px dashed #C7B6DC',
          }}
        >
          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              color: '#9E95AD',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              marginBottom: 8,
            }}
          >
            Your Admission ID
          </div>
          <div
            style={{
              fontSize: '1.8rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #74348F, #E11D48)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '2px',
            }}
          >
            {admissionId}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9E95AD', marginTop: 6 }}>
            Save this ID for future reference
          </div>
        </div>

        <div style={{ fontSize: '0.86rem', color: '#64267E', marginBottom: 22, lineHeight: 1.7 }}>
          <strong>{form.student_name}</strong>, you have applied for{' '}
          <strong style={{ color: '#74348F' }}>{courseName}</strong>
          {coursePrice ? (
            <>
              {' '}
              (<strong style={{ color: '#E11D48' }}>{coursePrice}</strong>)
            </>
          ) : null}
          .
          <br />
          {popupBlocked
            ? 'Click the button below to send your formatted details to +91 9263120049 on WhatsApp.'
            : 'WhatsApp (+91 9263120049) has been opened with your formatted enrollment details.'}
        </div>

        {whatsappUrl && (
          <div style={{ marginBottom: 16 }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '12px 28px',
                borderRadius: 50,
                textDecoration: 'none',
                background: '#25D366',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.9rem',
                boxShadow: '0 6px 20px rgba(37, 211, 102, 0.35)',
              }}
            >
              <i className="fab fa-whatsapp"></i>
              Send Details on WhatsApp
            </a>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/"
            style={{
              padding: '10px 24px',
              borderRadius: 50,
              textDecoration: 'none',
              background: '#DED7EC',
              color: '#74348F',
              fontWeight: 700,
              fontSize: '0.85rem',
              border: '1.5px solid #C7B6DC',
            }}
          >
            🏠 Go Home
          </Link>
          <Link
            to="/courses"
            style={{
              padding: '10px 24px',
              borderRadius: 50,
              textDecoration: 'none',
              background: 'linear-gradient(135deg, #74348F, #64267E)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.85rem',
            }}
          >
            📚 View Courses
          </Link>
        </div>
      </div>
    </main>
  );
}
