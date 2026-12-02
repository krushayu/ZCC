import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

const logo = "/Zenith_logo.png";

const WA_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.526 5.847L.057 23.492a.5.5 0 0 0 .614.632l5.796-1.517A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.667-.502-5.2-1.381l-.373-.215-3.44.901.916-3.349-.234-.381A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
  </svg>
);

const USER_SVG = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    width="15"
    height="15"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const SEARCH_SVG = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    width="16"
    height="16"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" strokeLinecap="round" />
  </svg>
);

const CLOSE_SVG = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    width="20"
    height="20"
  >
    <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
  </svg>
);

const CHEVRON_SVG = (open) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    width="13"
    height="13"
    style={{
      transition: "transform 0.25s",
      transform: open ? "rotate(180deg)" : "none",
    }}
  >
    <path d="m6 9 6 6 6-6" strokeLinecap="round" />
  </svg>
);

// ── NAVIGATION DATA WITH CORRECT LINKS ──
const NAV_LINKS = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about/zenith_computer_academy",
  },
  {
    label: "Courses",
    path: "/courses",
    // sub: [
    //   { label: 'O/A Level Preparation', desc: 'Cambridge exam coaching', path: '/courses/oa-level' },
    //   { label: 'IELTS & English', desc: 'Certified language programs', path: '/courses/ielts' },
    //   { label: 'Entry Test Prep', desc: 'MDCAT, ECAT, NTS', path: '/courses/entry-test' },
    //   { label: 'Mathematics', desc: 'From basics to advanced', path: '/courses/mathematics' },
    //   { label: 'Sciences', desc: 'Physics, Chemistry, Biology', path: '/courses/sciences' },
    //   { label: 'Professional Skills', desc: 'Soft skills & leadership', path: '/courses/professional-skills' },
    // ]
  },
  {
    label: "Coaching",
    path: "/Zenith_coaching_classes",
  },
  {
    label: "Computer Classes",
    path: "/Zenith_computer_classes",
  },
  {
    label: "Student Services",
    path: "/student-services",
    sub: [
      {
        label: "Certificate Verification",
        desc: "Verify your certificate online",
        path: "/student-services/certificate-verification",
      },
      {
        label: "Course Result",
        desc: "Check your exam results",
        path: "/student-services/course-result",
      },
      {
        label: "Admit Card Download",
        desc: "Download your admit card",
        path: "/student-services/admit-card-download",
      },
    ],
  },
  {
    label: "Consultancy",
    path: "/consultancy",
    sub: [
      {
        label: "Study Abroad",
        desc: "University admissions worldwide",
        path: "/consultancy/study-abroad",
      },
      {
        label: "Career Counseling",
        desc: "Personalized guidance",
        path: "/consultancy/career-counseling",
      },
      {
        label: "Visa Assistance",
        desc: "Documentation & processing",
        path: "/consultancy/visa-assistance",
      },
      {
        label: "Scholarship Guidance",
        desc: "Find funding opportunities",
        path: "/consultancy/scholarship-guidance",
      },
      {
        label: "Resume Building",
        desc: "Professional resume writing",
        path: "/consultancy/resume-building",
      },
      {
        label: "Interview Preparation",
        desc: "Mock interviews & tips",
        path: "/consultancy/interview-preparation",
      },
    ],
  },
  {
    label: "Gallery",
    path: "/gallery",
  },
  {
    label: "Contact Us",
    path: "/contact",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [openSub, setOpenSub] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const currentYear = new Date().getFullYear();
  const admissionPath = `/new_addmission_${currentYear}`;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      setTimeout(() => searchRef.current.focus(), 50);
    }
  }, [searchOpen]);

  const openSearch = () => {
    setSearchOpen(true);
    setSearchQuery("");
  };
  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };
  const closeSidebar = () => {
    setSidebarOpen(false);
    setOpenSub(null);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();

    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      closeSearch();
      closeSidebar();
    }
  };

  return (
    <>
      {/* ══════════════════ GLOW ANIMATION ══════════════════ */}
      <style>{`
        @keyframes glow {
          0% { box-shadow: 0 0 5px rgba(225,29,72,0.4), 0 0 10px rgba(116,52,143,0.3); }
          50% { box-shadow: 0 0 20px rgba(225,29,72,0.7), 0 0 30px rgba(116,52,143,0.5); }
          100% { box-shadow: 0 0 5px rgba(225,29,72,0.4), 0 0 10px rgba(116,52,143,0.3); }
        }
        .glow-button { animation: glow 2.5s infinite ease-in-out; }
      `}</style>

      {/* ══════════════════ HEADER ══════════════════ */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          width: "100%",
          background: scrolled
            ? "rgba(255,255,255,0.98)"
            : "rgba(255,255,255,0.96)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid #DED7EC",
          boxShadow: scrolled ? "0 4px 24px rgba(100,38,126,0.12)" : "none",
          transition: "box-shadow 0.25s, background 0.25s",
          fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
        }}
      >
        {/* ── TOP BAR ── */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px clamp(10px, 4vw, 20px)",
            boxSizing: "border-box",
            background: "#FFFFFF",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Brand */}
          <Link
            to="/"
            className="d-flex align-items-center gap-2 text-decoration-none"
            style={{
              flex: "1 1 auto",
              minWidth: 0,
              overflow: "hidden",
            }}
          >
            <img
              src={logo}
              alt="Zenith Academy"
              className="rounded-3"
              style={{
                width: 48,
                height: 48,
                objectFit: "contain",
                boxShadow: "0 2px 10px rgba(116,52,143,0.2)",
                flexShrink: 0,
              }}
            />
            <div
              className="d-flex flex-column lh-sm"
              style={{ minWidth: 0, overflow: "hidden" }}
            >
              <span
                style={{
                  fontWeight: 800,
                  fontSize: "1.15rem",
                  background:
                    "linear-gradient(130deg,#64267E,#74348F 50%,#E11D48)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                Zenith Computer Academy
              </span>
              <span
                style={{
                  fontSize: "0.63rem",
                  fontWeight: 600,
                  fontStyle: "italic",
                  color: "#E11D48",
                  opacity: 0.9,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                "Success Has No End Point."
              </span>
            </div>
          </Link>

          {/* Search Desktop */}
          <form
            className="d-none d-md-flex align-items-center gap-2 flex-grow-1"
            style={{
              maxWidth: 500,
              padding: "9px 18px",
              background: "rgba(222,215,236,0.35)",
              border: "1.5px solid #C7B6DC",
              borderRadius: 50,
              color: "#74348F",
            }}
            onSubmit={handleSearch}
          >
            {SEARCH_SVG}
            <input
              type="text"
              placeholder="Search courses, services, programs..."
              className="border-0 bg-transparent w-100"
              style={{
                outline: "none",
                fontSize: "0.86rem",
                fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                color: "#64267E",
              }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Right Actions */}
          <div
            className="d-flex align-items-center gap-2"
            style={{ marginLeft: "auto", flexShrink: 0 }}
          >
            <Link
              to={admissionPath}
              className="d-none d-sm-inline-block text-white text-decoration-none fw-bold rounded-pill glow-button"
              style={{
                padding: "8px 20px",
                fontSize: "0.82rem",
                whiteSpace: "nowrap",
                background: "linear-gradient(135deg,#E11D48,#74348F)",
                boxShadow: "0 3px 14px rgba(225,29,72,0.28)",
              }}
            >
              Enroll Now
            </Link>

            {/* <a href="https://wa.me/" target="_blank" rel="noreferrer"
              className="d-flex align-items-center justify-content-center rounded-circle text-white flex-shrink-0"
              style={{ width: 38, height: 38, background: '#25D366', textDecoration: 'none',
                boxShadow: '0 3px 12px rgba(37,211,102,0.28)'
              }}>
              {WA_SVG}
            </a> */}

            <Link
              to="/login"
              className="d-none d-lg-flex align-items-center gap-2 text-decoration-none fw-bold rounded-pill"
              style={{
                padding: "8px 16px",
                fontSize: "0.82rem",
                whiteSpace: "nowrap",
                border: "1.5px solid #74348F",
                color: "#74348F",
              }}
            >
              {USER_SVG}
              <span
                onMouseEnter={(e) =>
                  (e.currentTarget.parentElement.style.background =
                    "rgba(116,52,143,0.08)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.parentElement.style.background =
                    "transparent")
                }
              >
                Student Login
              </span>
            </Link>

            {/* Hamburger */}
            <button
              className="d-flex d-lg-none flex-column justify-content-center align-items-center gap-1 border-0 rounded-2"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              style={{
                width: 40,
                height: 40,
                padding: "7px 8px",
                cursor: "pointer",
                background: "rgba(116,52,143,0.08)",
                border: "1.5px solid #C7B6DC",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2.5,
                  background: "#74348F",
                  borderRadius: 3,
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2.5,
                  background: "#74348F",
                  borderRadius: 3,
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2.5,
                  background: "#74348F",
                  borderRadius: 3,
                }}
              />
            </button>
          </div>
        </div>

        {/* ── BOTTOM NAV ── */}
        <nav
          className="d-none d-lg-block w-100"
          style={{
            background: "linear-gradient(90deg,#64267E,#74348F 50%,#6B2D86)",
            borderTop: "1px solid rgba(199,182,220,0.2)",
          }}
        >
          <ul
            className="d-flex list-unstyled m-0 gap-1 px-4"
            style={{ width: "100%", boxSizing: "border-box" }}
          >
            {NAV_LINKS.map((link) => (
              <li
                key={link.label}
                className="position-relative"
                onMouseEnter={() => link.sub && setActiveMega(link.label)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <Link
                  to={link.path || "#"}
                  onClick={() => setActiveMega(null)}
                  className="d-flex align-items-center gap-1 text-decoration-none"
                  style={{
                    padding: "12px 14px",
                    color:
                      activeMega === link.label
                        ? "#FDE047"
                        : "rgba(255,255,255,0.92)",
                    fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                    fontSize: "0.84rem",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    borderRadius: "6px 6px 0 0",
                    background:
                      activeMega === link.label
                        ? "rgba(255,255,255,0.12)"
                        : "transparent",
                    transition: "background 0.2s, color 0.2s",
                  }}
                >
                  {link.label}
                  {link.sub && CHEVRON_SVG(activeMega === link.label)}
                </Link>

                {/* Mega Dropdown */}
                {link.sub && (
                  <div
                    className="position-absolute bg-white rounded-4 p-4"
                    style={{
                      top: "100%",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 500,
                      zIndex: 200,
                      border: "1px solid #C7B6DC",
                      boxShadow: "0 20px 56px rgba(100,38,126,0.18)",
                      opacity: activeMega === link.label ? 1 : 0,
                      pointerEvents:
                        activeMega === link.label ? "auto" : "none",
                      transition: "opacity 0.22s",
                    }}
                  >
                    <p
                      className="fw-bold text-uppercase mb-3 pb-2"
                      style={{
                        fontSize: "0.67rem",
                        letterSpacing: "1.2px",
                        color: "#E11D48",
                        borderBottom: "1px solid #DED7EC",
                      }}
                    >
                      <i className="fas fa-arrow-right me-2"></i>
                      {link.label}
                    </p>
                    <div className="row g-2">
                      {link.sub.map((item) => (
                        <div key={item.label} className="col-6">
                          <Link
                            to={item.path}
                            onClick={() => setActiveMega(null)}
                            className="d-flex align-items-start gap-2 p-2 text-decoration-none rounded-3"
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = "#DED7EC")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "transparent")
                            }
                            style={{ transition: "background 0.18s" }}
                          >
                            <span
                              className="flex-shrink-0 rounded-circle mt-1"
                              style={{
                                width: 8,
                                height: 8,
                                background:
                                  "linear-gradient(135deg,#74348F,#E11D48)",
                              }}
                            />
                            <div>
                              <strong
                                style={{
                                  display: "block",
                                  fontSize: "0.8rem",
                                  color: "#64267E",
                                  fontFamily:
                                    "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                                }}
                              >
                                {item.label}
                              </strong>
                              <small
                                style={{ fontSize: "0.7rem", color: "#9E95AD" }}
                              >
                                {item.desc}
                              </small>
                            </div>
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ══════════════════ OVERLAY ══════════════════ */}
      <div
        onClick={closeSidebar}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 500,
          background: "rgba(100,38,126,0.45)",
          backdropFilter: "blur(3px)",
          WebkitBackdropFilter: "blur(3px)",
          opacity: sidebarOpen ? 1 : 0,
          pointerEvents: sidebarOpen ? "all" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* ══════════════════ SIDEBAR ══════════════════ */}
      <aside
        aria-label="Mobile navigation"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: 320,
          maxWidth: "92vw",
          height: "100dvh",
          zIndex: 600,
          background: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
          overflowX: "hidden",
          transform: sidebarOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.34s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: "-6px 0 40px rgba(100,38,126,0.18)",
          fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
        }}
      >
        {/* Sidebar Header */}
        <div
          className="d-flex align-items-center justify-content-between p-3"
          style={{
            background: "#DED7EC",
            borderBottom: "1px solid #C7B6DC",
            flexShrink: 0,
          }}
        >
          <Link
            to="/"
            className="d-flex align-items-center gap-2 text-decoration-none"
            onClick={closeSidebar}
          >
            <img
              src={logo}
              alt="Zenith"
              className="rounded-3"
              style={{ width: 40, height: 40, objectFit: "contain" }}
            />
            <div className="d-flex flex-column lh-sm">
              <span
                style={{
                  fontWeight: 800,
                  fontSize: "0.98rem",
                  background:
                    "linear-gradient(130deg,#64267E,#74348F 50%,#E11D48)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Zenith Computer Academy
              </span>
              <span
                style={{
                  fontSize: "0.6rem",
                  fontStyle: "italic",
                  color: "#E11D48",
                  fontWeight: 600,
                  opacity: 0.9,
                }}
              >
                "Success Has No End Point."
              </span>
            </div>
          </Link>
          <button
            onClick={closeSidebar}
            aria-label="Close"
            className="d-flex align-items-center justify-content-center border-0 rounded-circle"
            style={{
              width: 36,
              height: 36,
              background: "rgba(116,52,143,0.12)",
              cursor: "pointer",
              border: "1px solid #C7B6DC",
              color: "#74348F",
              flexShrink: 0,
            }}
          >
            {CLOSE_SVG}
          </button>
        </div>

        {/* Sidebar Search */}
        <form
          className="d-flex align-items-center gap-2 mx-3 mt-3 px-3 py-2"
          style={{
            background: "rgba(222,215,236,0.45)",
            border: "1.5px solid #C7B6DC",
            borderRadius: 50,
            flexShrink: 0,
            color: "#74348F",
          }}
          onSubmit={handleSearch}
        >
          {SEARCH_SVG}
          <input
            type="text"
            placeholder="Search courses, programs..."
            className="border-0 bg-transparent w-100"
            style={{
              outline: "none",
              fontSize: "0.85rem",
              fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
              color: "#64267E",
            }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        {/* <Link
          to="/login"
          className="d-flex d-md-none align-items-center justify-content-center gap-1 text-decoration-none fw-bold rounded-pill flex-shrink-0"
          style={{
            padding: "8px 14px",
            fontSize: "0.78rem",
            whiteSpace: "nowrap",
            border: "1.5px solid #74348F",
            color: "#74348F",
          }}
        >
          {USER_SVG}
          <span>Login</span>
        </Link> */}

        {/* Sidebar Navigation */}
        <ul className="list-unstyled px-2 pt-2 mb-0" style={{ flex: 1 }}>
          {NAV_LINKS.map((link) => (
            <li
              key={link.label}
              style={{ borderBottom: "1px solid rgba(199,182,220,0.3)" }}
            >
              {link.sub ? (
                <>
                  <button
                    className="d-flex align-items-center justify-content-between w-100 border-0 px-3 py-3"
                    onClick={() =>
                      setOpenSub(openSub === link.label ? null : link.label)
                    }
                    style={{
                      fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                      fontSize: "0.92rem",
                      fontWeight: 600,
                      color: "#64267E",
                      borderRadius: 8,
                      cursor: "pointer",
                      background:
                        openSub === link.label
                          ? "rgba(222,215,236,0.45)"
                          : "transparent",
                    }}
                  >
                    <span>{link.label}</span>
                    {CHEVRON_SVG(openSub === link.label)}
                  </button>
                  <div
                    style={{
                      maxHeight: openSub === link.label ? 600 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  >
                    <ul className="list-unstyled ps-2 pb-2 mb-0">
                      {link.sub.map((item) => (
                        <li key={item.label}>
                          <Link
                            to={item.path}
                            className="d-flex align-items-start gap-2 px-3 py-2 text-decoration-none rounded-3"
                            onClick={closeSidebar}
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.background = "#DED7EC")
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.background = "transparent")
                            }
                            style={{ transition: "background 0.18s" }}
                          >
                            <span
                              className="flex-shrink-0 rounded-circle"
                              style={{
                                width: 7,
                                height: 7,
                                marginTop: 6,
                                background:
                                  "linear-gradient(135deg,#74348F,#E11D48)",
                              }}
                            />
                            <div>
                              <strong
                                style={{
                                  display: "block",
                                  fontSize: "0.8rem",
                                  color: "#64267E",
                                  fontFamily:
                                    "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                                }}
                              >
                                {item.label}
                              </strong>
                              <small
                                style={{
                                  fontSize: "0.69rem",
                                  color: "#9E95AD",
                                }}
                              >
                                {item.desc}
                              </small>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <Link
                  to={link.path || "#"}
                  className="d-block px-3 py-3 text-decoration-none fw-semibold rounded-2"
                  onClick={closeSidebar}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#DED7EC";
                    e.currentTarget.style.color = "#74348F";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#64267E";
                  }}
                  style={{
                    fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                    fontSize: "0.92rem",
                    color: "#64267E",
                    transition: "background 0.18s, color 0.18s",
                  }}
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Sidebar Actions */}
        <div
          className="p-3 d-flex flex-column gap-2"
          style={{
            borderTop: "1px solid #C7B6DC",
            flexShrink: 0,
            background: "rgba(222,215,236,0.35)",
          }}
        >
          <Link
            to={admissionPath}
            className="d-block text-center text-white text-decoration-none fw-bold py-2 rounded-pill glow-button"
            style={{
              background: "linear-gradient(135deg,#E11D48,#74348F)",
              fontSize: "0.84rem",
              boxShadow: "0 3px 14px rgba(225,29,72,0.28)",
            }}
          >
            Enroll Now
          </Link>
          <Link
            to="/login"
            className="d-flex align-items-center justify-content-center gap-2 text-decoration-none fw-bold py-2 rounded-pill "
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#74348F";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "#74348F";
            }}
            style={{
              border: "1.5px solid #74348F",
              color: "#74348F",
              fontSize: "0.83rem",
              transition: "background 0.2s, color 0.2s",
            }}
          >
            {USER_SVG}
            <span>Student Login</span>
          </Link>
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
            className="d-flex align-items-center justify-content-center gap-2 text-white text-decoration-none fw-bold py-2 rounded-pill"
            style={{ background: "#25D366", fontSize: "0.84rem" }}
          >
            {WA_SVG}
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </aside>

      {/* ══════════════════ SEARCH OVERLAY ══════════════════ */}
      <div
        onClick={closeSearch}
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 700,
          background: "rgba(100,38,126,0.72)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          opacity: searchOpen ? 1 : 0,
          pointerEvents: searchOpen ? "all" : "none",
          transition: "opacity 0.28s ease",
        }}
      />

      {/* Search Box */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 800,
          padding: "24px 20px 22px",
          background: "rgba(100,38,126,0.97)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(199,182,220,0.25)",
          transform: searchOpen ? "translateY(0)" : "translateY(-110%)",
          transition: "transform 0.34s cubic-bezier(0.4,0,0.2,1)",
          fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
        }}
      >
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span
            style={{
              color: "#C7B6DC",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Search Zenith Computer Academy
          </span>
          <button
            onClick={closeSearch}
            className="d-flex align-items-center justify-content-center border-0 rounded-circle"
            aria-label="Close search"
            style={{
              width: 36,
              height: 36,
              background: "rgba(255,255,255,0.12)",
              color: "#FFFFFF",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            {CLOSE_SVG}
          </button>
        </div>

        <form onSubmit={handleSearch}>
          <div
            className="d-flex align-items-center gap-3"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1.5px solid #C7B6DC",
              borderRadius: 50,
              padding: "11px 22px",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              width="20"
              height="20"
              style={{ color: "#FDE047", flexShrink: 0 }}
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && closeSearch()}
              placeholder="Search courses, programs, services..."
              className="border-0 bg-transparent w-100"
              style={{
                outline: "none",
                fontSize: "1.05rem",
                color: "#FFFFFF",
                fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="border-0 bg-transparent d-flex align-items-center p-0"
                style={{ color: "#C7B6DC", cursor: "pointer", flexShrink: 0 }}
                aria-label="Clear"
              >
                {CLOSE_SVG}
              </button>
            )}
          </div>
        </form>

        <div className="d-flex flex-wrap gap-2 mt-3">
          {[
            "O/A Level",
            "IELTS",
            "Entry Test",
            "Study Abroad",
            "Computer Classes",
            "Coaching",
          ].map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setSearchQuery(tag);
                navigate(`/search?q=${encodeURIComponent(tag)}`);
                closeSearch();
              }}
              className="border-0 rounded-pill"
              style={{
                padding: "5px 14px",
                fontSize: "0.76rem",
                fontWeight: 600,
                cursor: "pointer",
                background: "rgba(199,182,220,0.2)",
                color: "#DED7EC",
                fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif",
                transition: "background 0.18s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(225,29,72,0.45)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "rgba(199,182,220,0.2)")
              }
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* ══════════════════ FONT AWESOME CDN ══════════════════ */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
    </>
  );
}
