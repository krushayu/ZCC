import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import coursesData from '../data/courses.json';

const SITE_ORIGIN = 'https://zenithacademy.com';
const LOCATION_SUFFIX = 'Muzaffarpur, Bihar, India';

const CONSULTANCY_LABELS = {
  'study-abroad': 'Study Abroad Consultancy',
  'career-counseling': 'Career Counseling & Guidance',
  'visa-assistance': 'Visa Assistance & Documentation',
  'scholarship-guidance': 'Scholarship Guidance',
  'resume-building': 'Professional Resume Building',
  'interview-preparation': 'Interview Preparation & Mock Rounds',
};

const STUDENT_SERVICE_LABELS = {
  'certificate-verification': 'Certificate Verification Portal',
  'course-result': 'Course Result Portal',
  'admit-card-download': 'Admit Card Download Portal',
};

function upsertMeta(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let link = document.head.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function resolveSeo(pathname) {
  const year = new Date().getFullYear();

  const staticRoutes = {
    '/': {
      title: `Zenith Computer Academy & Computer Classes | ${LOCATION_SUFFIX} — DCA, ADCA, Coaching & Admission`,
      description:
        'Zenith Computer Academy (Zenith Computer Classes) at Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar, India. Join DCA, ADCA, Basic Computer, Tally Prime, Web Development, Python, Coaching Classes (7th-12th), Online Admission & Student Login.',
      keywords:
        'Zenith Computer Academy, Zenith Computer Classes, Computer Classes Muzaffarpur Bihar, Markan Chouck Pachdahi Road Muzaffarpur, DCA ADCA Tally Muzaffarpur, Best Computer Institute Bihar India',
    },
    '/Zenith_computer_classes': {
      title: `Zenith Computer Classes in ${LOCATION_SUFFIX} | Markan Chouck, Pachdahi Road`,
      description:
        'Practical computer classes in Muzaffarpur, Bihar, India at Markan Chouck, Pachdahi Road. Learn Basic Computer, MS Office, DCA, ADCA, Tally Prime, Python, Web Design, and Graphic Design with certified trainers.',
      keywords:
        'Zenith Computer Classes Muzaffarpur, Computer Class near Markan Chouck, Pachdahi Road Muzaffarpur Computer Institute, Muraul Muzaffarpur Computer Training, Bihar Computer Center',
    },
    '/Zenith_coaching_classes': {
      title: `Zenith Coaching Classes (7th–12th) | ${LOCATION_SUFFIX}`,
      description:
        'Academic coaching classes for Class 7th to 12th, Bihar Board & CBSE exam preparation, Olympiad, and foundation batches at Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar.',
      keywords:
        'Zenith Coaching Classes Muzaffarpur, Coaching Institute Muzaffarpur Bihar, Class 7 to 12 Coaching Markan Chouck, Bihar Board Coaching Muzaffarpur',
    },
    '/courses': {
      title: `All Computer Courses (DCA, ADCA, Web Dev, Tally) | Zenith Academy ${LOCATION_SUFFIX}`,
      description:
        'Explore job-oriented computer courses at Zenith Computer Academy, Muzaffarpur, Bihar: Basic Computer, MS Office, DCA, ADCA, Tally Prime, Python, Full Stack Web Development, Graphic Design, and Digital Marketing.',
      keywords:
        'Computer Courses Muzaffarpur, DCA Fees Duration Muzaffarpur, ADCA Course Muzaffarpur Bihar, Tally Prime Muzaffarpur, Web Development Classes Bihar',
    },
    '/admission': {
      title: `Online Course Admission Form ${year} | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description: `Apply online for DCA, ADCA, Basic Computer, Tally Prime, Web Development, and Python courses (${year}) at Zenith Computer Academy, Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar.`,
      keywords:
        'Zenith Admission Form, Online Computer Course Admission Muzaffarpur, Zenith Academy Enrollment Bihar, Enroll Computer Class Muzaffarpur',
    },
    '/login': {
      title: `Student Login Portal | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description:
        'Sign in to the Zenith Computer Academy Student Portal in Muzaffarpur, Bihar to view student profile, course status, and academy updates.',
      keywords:
        'Zenith Student Login, Zenith Academy Login Portal Muzaffarpur, Student Portal Bihar',
    },
    '/student/login': {
      title: `Student Login | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description:
        'Official student login page for Zenith Computer Academy, Markan Chouck, Muzaffarpur, Bihar.',
      keywords: 'Zenith Student Login, Student Portal Muzaffarpur',
    },
    '/about/zenith_computer_academy': {
      title: `About Zenith Computer Academy | Best Institute in ${LOCATION_SUFFIX}`,
      description:
        'Learn about Zenith Computer Academy at Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar — our teaching mission, practical computer labs, academic coaching, and mentorship.',
      keywords:
        'About Zenith Academy Muzaffarpur, Computer Academy Muzaffarpur Bihar, Zenith Classes History Teachers',
    },
    '/contact': {
      title: `Contact & Campus Location — Markan Chouck, ${LOCATION_SUFFIX} | Zenith Computer Academy`,
      description:
        'Visit Zenith Computer Academy at Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar, India or call/WhatsApp +91 92631 20049 for computer class batches, fees, and admissions.',
      keywords:
        'Zenith Computer Academy Contact Number, Markan Chouck Pachdahi Road Muzaffarpur Location, Zenith Phone Number 9263120049, Muzaffarpur Computer Institute Map',
    },
    '/gallery': {
      title: `Campus & Classroom Gallery | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description:
        'Browse computer lab, classroom sessions, workshops, and student event highlights at Zenith Computer Academy, Muzaffarpur, Bihar.',
      keywords: 'Zenith Academy Gallery, Computer Lab Muzaffarpur, Zenith Events Bihar',
    },
    '/search': {
      title: `Search Courses & Services | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description:
        'Search computer courses, coaching programs, and consultancy services offered by Zenith Computer Academy in Muzaffarpur, Bihar, India.',
      keywords: 'Search Zenith Courses Muzaffarpur, Computer Course Finder Bihar',
    },
    '/student/profile': {
      title: 'Student Profile | Zenith Computer Academy',
      description: 'Authenticated student profile dashboard at Zenith Computer Academy.',
      keywords: 'Zenith Student Profile',
      robots: 'noindex, nofollow',
    },
    '/student/logout': {
      title: 'Logging Out | Zenith Computer Academy',
      description: 'Signing out from Zenith Computer Academy student session.',
      keywords: 'Zenith Logout',
      robots: 'noindex, nofollow',
    },
  };

  if (staticRoutes[pathname]) {
    return staticRoutes[pathname];
  }

  if (pathname.startsWith('/new_addmission_')) {
    return {
      title: `New Admission Form (${year}) | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description: `Quick registration for ${year} admissions at Zenith Computer Academy, Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar via WhatsApp (+91 92631 20049).`,
      keywords: `Zenith New Admission ${year}, Muzaffarpur Computer Admission, Apply Online Zenith Bihar`,
    };
  }

  if (pathname.startsWith('/courses/')) {
    const [, , courseId] = pathname.split('/');
    const course = coursesData.find((c) => c.id === courseId);
    if (course) {
      return {
        title: `${course.title} (${course.fullTitle}) in ${LOCATION_SUFFIX} | Zenith Computer Academy`,
        description: `${course.description} Duration: ${course.duration}, Level: ${course.level}. Join ${course.fullTitle} at Zenith Computer Academy, Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar.`,
        keywords: `${course.title} Course Muzaffarpur, ${course.fullTitle} Bihar, Zenith Computer Classes ${course.title}, Computer Training Muzaffarpur`,
      };
    }
  }

  if (pathname === '/consultancy' || pathname.startsWith('/consultancy/')) {
    const slug = pathname.replace('/consultancy/', '').replace('/consultancy', '');
    const label = CONSULTANCY_LABELS[slug] || 'Career & Education Consultancy';
    return {
      title: `${label} in ${LOCATION_SUFFIX} | Zenith Computer Academy`,
      description: `${label} services by Zenith Academy at Markan Chouck, Pachdahi Road, Muzaffarpur, Bihar, India. Call +91 92631 20049 for personalized counseling.`,
      keywords: `${label} Muzaffarpur, Career Consultancy Bihar, Zenith Consultancy Services India`,
    };
  }

  if (pathname === '/student-services' || pathname.startsWith('/student-services/')) {
    const slug = pathname.replace('/student-services/', '').replace('/student-services', '');
    const label = STUDENT_SERVICE_LABELS[slug] || 'Student Services Portal';
    return {
      title: `${label} | Zenith Computer Academy, ${LOCATION_SUFFIX}`,
      description: `${label} for Zenith Computer Academy students in Muzaffarpur, Bihar — verify certificates, results, and exam hall tickets.`,
      keywords: `${label} Zenith, Certificate Verification Muzaffarpur, Student Services Bihar`,
    };
  }

  return staticRoutes['/'];
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveSeo(pathname);
    const canonicalUrl = `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`;

    document.title = seo.title;
    upsertMeta('name', 'title', seo.title);
    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', seo.robots || 'index, follow');

    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);

    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:url', canonicalUrl);

    upsertLink('canonical', canonicalUrl);
  }, [pathname]);

  return null;
}
