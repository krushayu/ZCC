import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const logo = '/Zenith_logo.png';

const EYE_OPEN = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EYE_CLOSED = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default function StudentLoginPage() {
  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await fetch('http://localhost:5000/api/students/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reg_no: regNo, password }),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('studentRegNo', data.reg_no);
        navigate('/students/profile');
      } else {
        setError(data.error || 'Login failed. Please try again.');
      }
    } catch {
      setError('Could not connect to the server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        .rocket-login-page * {
          box-sizing: border-box;
          font-family: 'Poppins', 'Segoe UI', system-ui, sans-serif;
        }
        .rocket-login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(90deg, #6b2d86 0%, #6b2d86 54%, #ded7ec 54%, #ded7ec 100%);
        }
        .rocket-card {
          width: 100%;
          max-width: 920px;
          min-height: 520px;
          background: #ffffff;
          border-radius: 6px;
          box-shadow: 0 24px 60px rgba(34, 10, 48, 0.32);
          display: flex;
          position: relative;
          overflow: hidden;
          z-index: 2;
        }
        /* Left Purple Illustration Area */
        .rocket-left {
          flex: 0 0 58%;
          background: linear-gradient(135deg, #64267e 0%, #7c3899 100%);
          position: relative;
          padding: 48px 44px;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
        }
        .rocket-brand {
          position: relative;
          z-index: 3;
        }
        .rocket-brand-top {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          margin-bottom: 18px;
        }
        .rocket-brand-top img {
          width: 36px;
          height: 36px;
          object-fit: contain;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.15);
          padding: 3px;
        }
        .rocket-brand-top span {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.3px;
        }
        .rocket-title {
          font-size: 2rem;
          font-weight: 500;
          margin: 0 0 6px;
          letter-spacing: 0.2px;
          line-height: 1.2;
        }
        .rocket-subtitle {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.85);
          margin: 0;
          font-weight: 400;
        }
        /* Right White Form Area */
        .rocket-right {
          flex: 1;
          background: #ffffff;
          padding: 48px 44px 40px 24px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          position: relative;
          z-index: 4;
        }
        .form-container {
          width: 100%;
          max-width: 280px;
        }
        .login-heading {
          text-align: center;
          color: #74348f;
          font-size: 1.15rem;
          font-weight: 600;
          letter-spacing: 0.8px;
          margin: 0 0 4px;
          text-transform: uppercase;
        }
        .login-subheading {
          text-align: center;
          color: #9e95ad;
          font-size: 0.72rem;
          margin: 0 0 26px;
        }
        /* Lavender Pill Inputs */
        .pill-input-group {
          position: relative;
          margin-bottom: 14px;
        }
        .pill-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          color: #ffffff;
          display: flex;
          pointer-events: none;
        }
        .pill-input {
          width: 100%;
          padding: 10px 16px 10px 42px;
          border: none;
          border-radius: 999px;
          background: #c7b6dc;
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 500;
          outline: none;
          transition: background 0.2s, box-shadow 0.2s;
        }
        .pill-input::placeholder {
          color: rgba(255, 255, 255, 0.88);
        }
        .pill-input:focus {
          background: #b7a2d1;
          box-shadow: 0 0 0 3px rgba(116, 52, 143, 0.18);
        }
        .pill-input.has-error {
          background: #e199ac;
        }
        /* Remember & Forgot Row */
        .form-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.7rem;
          color: #8c829c;
          margin: 10px 4px 20px;
        }
        .remember-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          user-select: none;
        }
        .remember-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #74348f;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          transition: opacity 0.2s;
        }
        .meta-link {
          color: #8c829c;
          text-decoration: none;
          transition: color 0.2s;
        }
        .meta-link:hover {
          color: #74348f;
          text-decoration: underline;
        }
        /* Sharp Purple Login Button */
        .rocket-submit-btn {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 3px;
          background: #74348f;
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          box-shadow: 0 4px 12px rgba(116, 52, 143, 0.28);
        }
        .rocket-submit-btn:hover:not(:disabled) {
          background: #5f2777;
          transform: translateY(-1px);
        }
        .rocket-submit-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }
        .bottom-links {
          margin-top: 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .create-account-link {
          color: #74348f;
          font-size: 0.85rem;
          font-weight: 500;
          text-decoration: none;
        }
        .create-account-link:hover {
          text-decoration: underline;
        }
        .support-link {
          color: #9e95ad;
          font-size: 0.72rem;
          text-decoration: none;
        }
        .support-link:hover {
          color: #74348f;
        }

        @media (max-width: 768px) {
          .rocket-login-page {
            background: #6b2d86;
          }
          .rocket-card {
            flex-direction: column;
            max-width: 420px;
          }
          .rocket-left {
            flex: none;
            padding: 36px 28px 64px;
          }
          .rocket-right {
            padding: 32px 28px 36px;
          }
          .desktop-cloud-svg {
            display: none;
          }
        }
      `}</style>

      <div className="rocket-login-page">
        {/* Background Decorative Cloud Seam (matches outer page split) */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {/* Ambient stars & planets on outer purple side */}
          <circle cx="110" cy="130" r="55" fill="rgba(219, 39, 119, 0.14)" />
          <circle cx="290" cy="780" r="24" fill="rgba(255, 255, 255, 0.08)" />
          <circle cx="70" cy="310" r="3" fill="rgba(255,255,255,0.45)" />
          <circle cx="210" cy="90" r="2.5" fill="rgba(255,255,255,0.35)" />
          <circle cx="160" cy="690" r="3" fill="rgba(255,255,255,0.4)" />
          <circle cx="420" cy="830" r="2.5" fill="rgba(255,255,255,0.35)" />

          {/* Outer Soft Smoke Layer */}
          <path
            d="M 750 0 C 780 60, 810 110, 770 170 C 820 220, 810 310, 760 360 C 800 430, 780 540, 720 600 C 760 680, 720 790, 640 850 L 600 900 L 1440 900 L 1440 0 Z"
            fill="rgba(255, 255, 255, 0.18)"
          />
          {/* Outer Lavender Cloud Edge */}
          <path
            d="M 810 0 C 850 70, 840 150, 795 210 C 855 270, 845 360, 790 420 C 835 490, 805 600, 745 670 C 785 750, 730 840, 660 900 L 1440 900 L 1440 0 Z"
            fill="#ded7ec"
          />
        </svg>

        {/* Main Card */}
        <div className="rocket-card">
          {/* Left Panel with Rocket & Smoke Cloud Illustration */}
          <div className="rocket-left">
            <div className="rocket-brand">
              <Link to="/" className="rocket-brand-top">
                <img src={logo} alt="Zenith Computer Academy" />
                <span>Zenith Computer Academy</span>
              </Link>
              <h1 className="rocket-title">Student Portal</h1>
              <p className="rocket-subtitle">Launch your learning journey</p>
            </div>

            {/* Rocket + Stars + Smoke Cloud SVG */}
            <svg
              className="desktop-cloud-svg"
              viewBox="0 0 540 520"
              preserveAspectRatio="none"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            >
              {/* Soft Planets */}
              <circle cx="115" cy="360" r="46" fill="rgba(255, 255, 255, 0.08)" />
              <circle cx="435" cy="145" r="18" fill="rgba(255, 255, 255, 0.16)" />
              <circle cx="385" cy="340" r="14" fill="rgba(255, 255, 255, 0.14)" />

              {/* Twinkling Stars */}
              <circle cx="52" cy="215" r="2.5" fill="rgba(255,255,255,0.6)" />
              <circle cx="165" cy="185" r="2" fill="rgba(255,255,255,0.5)" />
              <circle cx="365" cy="70" r="2.5" fill="rgba(255,255,255,0.6)" />
              <circle cx="415" cy="235" r="2" fill="rgba(255,255,255,0.55)" />
              <circle cx="315" cy="435" r="2.5" fill="rgba(255,255,255,0.5)" />
              <circle cx="85" cy="465" r="2" fill="rgba(255,255,255,0.45)" />

              {/* Rocket Aura Glow */}
              <path
                d="M 125 185 C 165 155, 245 200, 345 310 L 245 415 C 155 310, 100 215, 125 185 Z"
                fill="rgba(255, 255, 255, 0.09)"
              />

              {/* Translucent Outer Smoke Layer */}
              <path
                d="M 455 0
                   C 440 40, 465 75, 435 110
                   C 475 145, 465 205, 425 235
                   C 455 275, 435 335, 385 360
                   L 240 275
                   L 335 410
                   C 305 445, 285 485, 255 520
                   L 540 520 L 540 0 Z"
                fill="rgba(255, 255, 255, 0.22)"
              />

              {/* Solid White Smoke Cloud Divider (merges seamlessly into right panel) */}
              <path
                d="M 495 0
                   C 470 35, 495 80, 465 115
                   C 505 150, 495 215, 455 245
                   C 485 285, 460 345, 410 365
                   L 242 272
                   L 355 415
                   C 325 450, 305 485, 280 520
                   L 540 520 L 540 0 Z"
                fill="#ffffff"
              />

              {/* Rocket Illustration */}
              <g transform="translate(195, 232) rotate(-42)">
                {/* Exhaust Flame */}
                <path d="M -12 36 Q 0 64 12 36 Z" fill="#f472b6" />
                <path d="M -6 36 Q 0 52 6 36 Z" fill="#fde047" />

                {/* Left & Right Fins */}
                <path d="M -18 14 L -34 34 L -14 30 Z" fill="#e11d48" />
                <path d="M 18 14 L 34 34 L 14 30 Z" fill="#e11d48" />

                {/* Rocket Main White Body */}
                <path
                  d="M 0 -46 C 22 -24, 24 12, 16 34 L -16 34 C -24 12, -22 -24, 0 -46 Z"
                  fill="#ffffff"
                />

                {/* Magenta Nose Cone */}
                <path
                  d="M 0 -46 C 11 -35, 16 -23, 18 -14 L -18 -14 C -16 -23, -11 -35, 0 -46 Z"
                  fill="#e11d48"
                />

                {/* Circular Porthole Window */}
                <circle cx="0" cy="4" r="10" fill="#e11d48" />
                <circle cx="0" cy="4" r="6" fill="#9d174d" />
                <circle cx="-2" cy="2" r="2" fill="rgba(255,255,255,0.6)" />
              </g>
            </svg>
          </div>

          {/* Right Panel: White Login Form */}
          <div className="rocket-right">
            <div className="form-container">
              <h2 className="login-heading">Student Login</h2>
              <p className="login-subheading">Welcome to Zenith Portal</p>

              {error && (
                <div
                  style={{
                    background: '#fff1f2',
                    border: '1px solid #fecdd3',
                    color: '#be123c',
                    fontSize: '0.74rem',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    marginBottom: '14px',
                    textAlign: 'center',
                  }}
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin}>
                {/* Registration Number Pill Input */}
                <div className="pill-input-group">
                  <span className="pill-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    className={`pill-input${error ? ' has-error' : ''}`}
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                    required
                    placeholder="Registration No."
                    autoComplete="username"
                  />
                </div>

                {/* Password Pill Input */}
                <div className="pill-input-group">
                  <span className="pill-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                    </svg>
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    className={`pill-input${error ? ' has-error' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Password"
                    autoComplete="current-password"
                    style={{ paddingRight: 38 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#ffffff',
                      display: 'flex',
                      padding: 2,
                      opacity: 0.85,
                    }}
                  >
                    {showPass ? EYE_CLOSED : EYE_OPEN}
                  </button>
                </div>

                {/* Remember & Forgot Row */}
                <div className="form-meta-row">
                  <label className="remember-label" onClick={() => setRemember(!remember)}>
                    <span className="remember-dot" style={{ opacity: remember ? 1 : 0.35 }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" width="9" height="9">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>Remember</span>
                  </label>

                  <a href="#" className="meta-link">
                    Forgot password ?
                  </a>
                </div>

                {/* Login Submit Button */}
                <button type="submit" className="rocket-submit-btn" disabled={loading}>
                  {loading ? 'SIGNING IN...' : 'LOGIN'}
                </button>
              </form>

              {/* Bottom Links */}
              <div className="bottom-links">
                <Link to={`/new_addmission_${new Date().getFullYear()}`} className="create-account-link">
                  New Admission
                </Link>
                <Link to="/contact" className="support-link">
                  Need help? Contact Admin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}