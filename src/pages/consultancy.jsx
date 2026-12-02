import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const WHATSAPP_NO = '919263120049';

const OVERVIEW_DATA = {
  slug: '',
  badge: 'ZENITH CONSULTANCY HUB',
  title: 'Career & Global Education Consultancy',
  accentWord: 'Consultancy',
  shortDesc: 'Expert academic, visa, scholarship, and career mentoring under one roof.',
  heroIntro:
    'Whether you are planning international university admissions, exploring the right career path, applying for scholarships, or preparing for job interviews, Zenith Academy mentors guide you step by step.',
  icon: 'fa-handshake',
  color: '#74348F',
  highlights: [
    { value: '6 Services', label: 'Specialized Tracks' },
    { value: '1-on-1', label: 'Expert Mentoring' },
    { value: 'End-to-End', label: 'Application Support' },
  ],
  overviewTitle: 'Complete Guidance for Every Milestone',
  overviewDesc:
    'Select any consultancy track from the navigation bar or below to view dedicated process steps, document checklists, deliverables, and FAQs tailored to your goal.',
  offerings: [
    {
      icon: 'fa-globe-americas',
      title: 'Global Admissions Desk',
      desc: 'Course, country, and university shortlisting matched to your academic background and budget.',
    },
    {
      icon: 'fa-compass',
      title: 'Career Roadmapping',
      desc: 'Aptitude evaluation and practical skill-to-job planning for students and fresh graduates.',
    },
    {
      icon: 'fa-passport',
      title: 'Documentation & Visas',
      desc: 'Error-free file verification, SOP editing, financial document review, and visa filing help.',
    },
    {
      icon: 'fa-file-signature',
      title: 'Job Readiness Support',
      desc: 'ATS-friendly resumes, LinkedIn profiles, and real mock interviews with expert feedback.',
    },
  ],
  process: [
    { step: '01', title: 'Profile Evaluation', desc: 'Discuss your academics, budget, skills, and target timeline with our counselor.' },
    { step: '02', title: 'Action Blueprint', desc: 'Receive a tailored shortlist of universities, scholarships, or career milestones.' },
    { step: '03', title: 'Document & Skill Prep', desc: 'Complete SOPs, resumes, visa forms, or mock interview rounds with guided reviews.' },
    { step: '04', title: 'Final Execution', desc: 'Submit verified applications and step confidently into admissions or interviews.' },
  ],
  idealFor: [
    'Students planning undergraduate or postgraduate study abroad',
    '10th, 12th, and college students confused about career choices',
    'Scholarship seekers looking to lower tuition and living expenses',
    'Job seekers preparing standout resumes and cracking technical/HR interviews',
  ],
  deliverables: [
    'Dedicated 1-on-1 counseling session tailored to your goal',
    'Structured document checklist and timeline tracker',
    'Personalized university, scholarship, or career roadmap',
    'Direct mentor follow-up support via WhatsApp & in-person desk',
  ],
  faqs: [
    {
      q: 'How do I book a consultancy session at Zenith Academy?',
      a: 'Choose your required service below or send your basic details through our quick consultation form to schedule a free initial counseling session via WhatsApp or at our center.',
    },
    {
      q: 'Can I combine computer courses with career counseling or interview prep?',
      a: 'Yes. Many students pair our technical programs (DCA, ADCA, Web Development, Tally Prime) with Resume Building and Interview Preparation for faster job placement.',
    },
    {
      q: 'Do you assist with both domestic admissions and study abroad?',
      a: 'Yes, our counselors guide students for both Indian colleges/career tracks and international university admissions worldwide.',
    },
    {
      q: 'Is there a checklist provided before starting visa or admission paperwork?',
      a: 'Yes, every registered applicant receives a complete step-by-step document checklist before submission.',
    },
  ],
};

const CONSULTANCY_SERVICES = [
  {
    slug: 'study-abroad',
    badge: 'STUDY ABROAD',
    title: 'Study Abroad Admissions',
    navTitle: 'Study Abroad',
    shortDesc: 'University admissions worldwide',
    heroIntro:
      'Turn international university goals into reality with personalized country comparison, university shortlisting, SOP/LOR review, and complete admission filing support across top study destinations.',
    icon: 'fa-globe',
    color: '#74348F',
    highlights: [
      { value: '15+ Countries', label: 'Global Destinations' },
      { value: 'SOP & LOR', label: 'Application Editing' },
      { value: 'Intake Plan', label: 'Fall / Spring / Summer' },
    ],
    overviewTitle: 'End-to-End International University Admissions',
    overviewDesc:
      'From selecting the right degree and budget-friendly country to receiving your unconditional offer letter, our study abroad desk manages every milestone cleanly.',
    offerings: [
      {
        icon: 'fa-university',
        title: 'Country & University Shortlisting',
        desc: 'Curated university options matched to your marks, budget, intake timeline, and post-study goals.',
      },
      {
        icon: 'fa-pen-nib',
        title: 'SOP, LOR & Essay Review',
        desc: 'Structured editing of Statements of Purpose and Letters of Recommendation tailored to admissions committees.',
      },
      {
        icon: 'fa-language',
        title: 'Test & Language Planning',
        desc: 'Guidance on IELTS, TOEFL, PTE, Duolingo, GRE, and SAT score targets and test schedules.',
      },
      {
        icon: 'fa-plane-departure',
        title: 'Offer & Pre-Departure Support',
        desc: 'Application tracking, tuition deposit guidance, accommodation pointers, and pre-departure briefing.',
      },
    ],
    process: [
      { step: '01', title: 'Academic Assessment', desc: 'Evaluate transcripts, test scores, budget range, and preferred countries.' },
      { step: '02', title: 'Smart Shortlisting', desc: 'Finalize ambitious, target, and safe universities with upcoming intake deadlines.' },
      { step: '03', title: 'Application Filing', desc: 'Prepare transcripts, SOP/LOR drafts, and submit error-free university portals.' },
      { step: '04', title: 'Offer & Enrollment', desc: 'Compare offer letters, secure scholarship waivers, and move to visa preparation.' },
    ],
    idealFor: [
      '12th pass students targeting international Bachelor programs',
      'Graduates planning Master’s, PG Diploma, or MBA degrees abroad',
      'Students unsure how to pick between UK, Canada, Australia, Europe, USA, or Asia',
      'Applicants wanting clean SOPs and error-free portal submissions',
    ],
    deliverables: [
      'Personalized shortlist of universities with fee & deadline comparison',
      'Edited Statement of Purpose (SOP) and LOR templates',
      'Complete admission application & portal tracking sheet',
      'Offer-letter comparison and pre-departure readiness guide',
    ],
    faqs: [
      {
        q: 'Which study abroad countries do you guide for?',
        a: 'We guide applicants for major study destinations including the UK, Canada, Australia, USA, Germany, Ireland, UAE, and other European and Asian universities.',
      },
      {
        q: 'When should I start my Study Abroad application?',
        a: 'Ideally start 6 to 9 months before your target intake so there is ample time for English proficiency tests, SOP drafting, scholarships, and visa processing.',
      },
      {
        q: 'Can I apply if I do not have my final semester marksheet yet?',
        a: 'Yes, most international universities accept provisional transcripts or predicted scores for issuing conditional offer letters.',
      },
      {
        q: 'Do you help write and refine Statements of Purpose (SOP)?',
        a: 'Yes, we guide you through structuring your academic background, projects, and career objectives into a strong, original SOP.',
      },
    ],
  },
  {
    slug: 'career-counseling',
    badge: 'CAREER COUNSELING',
    title: 'Career Counseling & Roadmapping',
    navTitle: 'Career Counseling',
    shortDesc: 'Personalized guidance',
    heroIntro:
      'Eliminate confusion after school or college with structured 1-on-1 career counseling. Discover in-demand tech, accounting, design, and academic streams aligned with your natural strengths.',
    icon: 'fa-compass',
    color: '#E11D48',
    highlights: [
      { value: '1-on-1', label: 'Counseling Sessions' },
      { value: 'Skill Map', label: 'Industry Aligned' },
      { value: 'All Streams', label: 'School to Graduate' },
    ],
    overviewTitle: 'Clarity Before You Invest Years & Tuition',
    overviewDesc:
      'Choosing the right career direction early saves years of trial and error. Our counselors map your interests and strengths to realistic job roles and skill tracks.',
    offerings: [
      {
        icon: 'fa-user-check',
        title: 'Strength & Interest Assessment',
        desc: 'Structured evaluation of your aptitude, analytical ability, creativity, and work preferences.',
      },
      {
        icon: 'fa-route',
        title: 'Stream & Degree Selection',
        desc: 'Clear advice after 10th, 12th, or graduation on Arts, Commerce, Science, CS, or vocational tracks.',
      },
      {
        icon: 'fa-laptop-code',
        title: 'IT & Job-Skill Planning',
        desc: 'Actionable mapping of computer skills (Coding, Accounting, Design, Digital Marketing) to salaries & roles.',
      },
      {
        icon: 'fa-calendar-check',
        title: '6-Month & 2-Year Action Plan',
        desc: 'Milestone-based roadmap covering certifications, internships, and portfolio projects.',
      },
    ],
    process: [
      { step: '01', title: 'Discovery Conversation', desc: 'Understand your academic history, family priorities, and current confusion points.' },
      { step: '02', title: 'Career Option Comparison', desc: 'Compare 3–4 practical career paths across growth, salary, and learning effort.' },
      { step: '03', title: 'Skill & Course Alignment', desc: 'Identify certifications, projects, and degree paths needed for your target role.' },
      { step: '04', title: 'Follow-Up Check-Ins', desc: 'Stay accountable with scheduled milestone check-ins as you execute the plan.' },
    ],
    idealFor: [
      'Class 10 & 12 students choosing academic streams or colleges',
      'Graduates planning a shift into IT, software, design, or accounting',
      'Students feeling stuck between government prep and private sector jobs',
      'Parents seeking clear, realistic guidance for their child’s career',
    ],
    deliverables: [
      'One-on-one counseling session with a senior career mentor',
      'Written comparison of top 3 suitable career tracks',
      'Recommended skill roadmap & certification timeline',
      'Parent-inclusive Q&A session if requested',
    ],
    faqs: [
      {
        q: 'Who should take Career Counseling?',
        a: 'Students after Class 10th or 12th, college students unsure about placements, and graduates wanting to transition into tech or accounting roles benefit the most.',
      },
      {
        q: 'Will you help me choose between software, design, and accounting careers?',
        a: 'Yes, we break down daily work, required tools, learning curve, and local/remote job demand for each track so you can choose with confidence.',
      },
      {
        q: 'Are parents allowed to join the counseling session?',
        a: 'Yes, we encourage parents to attend or join a summary discussion so everyone stays aligned on the roadmap.',
      },
      {
        q: 'What if I am from a non-IT background and want a computer career?',
        a: 'Many fields such as UI/Graphic Design, Digital Marketing, Tally Accounting, and entry-level Web Development welcome students from any stream with structured practical training.',
      },
    ],
  },
  {
    slug: 'visa-assistance',
    badge: 'VISA ASSISTANCE',
    title: 'Visa Assistance & Documentation',
    navTitle: 'Visa Assistance',
    shortDesc: 'Documentation & processing',
    heroIntro:
      'Navigate complex embassy rules without last-minute panic. Get thorough visa documentation review, financial sponsorship verification, application form assistance, and credibility interview prep.',
    icon: 'fa-passport',
    color: '#64267E',
    highlights: [
      { value: 'Checklist', label: 'Embassy Compliant' },
      { value: 'Financial', label: 'Sponsor File Audit' },
      { value: 'Mock Prep', label: 'Credibility Interviews' },
    ],
    overviewTitle: 'Accurate Visa Files Built to Avoid Delays & Refusals',
    overviewDesc:
      'Even strong university admissions can stumble over incomplete paperwork or unclear financial explanations. We inspect every page before embassy submission.',
    offerings: [
      {
        icon: 'fa-folder-open',
        title: 'Document Checklist & Audit',
        desc: 'Country-specific review of passport, academic transcripts, offer letters, medicals, and PCC.',
      },
      {
        icon: 'fa-landmark',
        title: 'Financial & Sponsor Verification',
        desc: 'Guidance on bank statements, education loan sanction letters, ITRs, and sponsor affidavits.',
      },
      {
        icon: 'fa-file-invoice',
        title: 'Visa Form & Cover Letter Help',
        desc: 'Careful verification of DS-160 / VFS / embassy portal entries and visa cover letters.',
      },
      {
        icon: 'fa-comments',
        title: 'Embassy Interview Preparation',
        desc: 'One-on-one mock visa interviews focusing on study intent, funding clarity, and confidence.',
      },
    ],
    process: [
      { step: '01', title: 'Checklist Issuance', desc: 'Receive an itemized, country-specific document checklist based on your visa category.' },
      { step: '02', title: 'Financial & File Audit', desc: 'Verify fund maturity dates, sponsor relationship proof, and gap explanations.' },
      { step: '03', title: 'Form Filing & Biometrics', desc: 'Double-check portal entries, pay visa fees, and book biometric/VFS slots.' },
      { step: '04', title: 'Mock Interview & Decision', desc: 'Practice embassy interview questions and track passport dispatch status.' },
    ],
    idealFor: [
      'Students holding an unconditional or conditional university offer letter',
      'Applicants worried about study gaps or sponsor financial documentation',
      'First-time international travelers unfamiliar with VFS/embassy steps',
      'Re-applicants needing a thorough review after a previous visa refusal',
    ],
    deliverables: [
      'Complete itemized visa document checklist for your destination',
      'Line-by-line review of visa application forms before locking',
      'Structured visa cover letter / SOP alignment check',
      'Simulated visa interview practice with actionable feedback',
    ],
    faqs: [
      {
        q: 'How early should I begin visa documentation?',
        a: 'Start preparing financial and sponsor documents immediately after applying to universities, ideally 3 to 4 months before your course start date.',
      },
      {
        q: 'Can you review my financial sponsor papers before submission?',
        a: 'Yes, we inspect bank balance statements, loan letters, affidavits, and income documents against embassy guidelines to catch discrepancies early.',
      },
      {
        q: 'Do all countries require an in-person visa interview?',
        a: 'Countries like the USA require a consular interview, while destinations such as the UK or Australia may conduct credibility interviews or rely heavily on SOP/GTE documentation.',
      },
      {
        q: 'What if I have an academic or work gap?',
        a: 'Acceptable gaps can be clearly explained with valid experience letters, course certificates, or supporting timelines in your visa file.',
      },
    ],
  },
  {
    slug: 'scholarship-guidance',
    badge: 'SCHOLARSHIP GUIDANCE',
    title: 'Scholarship & Funding Guidance',
    navTitle: 'Scholarship Guidance',
    shortDesc: 'Find funding opportunities',
    heroIntro:
      'Reduce your financial burden by uncovering merit scholarships, need-based waivers, government fellowships, and university tuition discounts that match your academic profile.',
    icon: 'fa-award',
    color: '#7C3899',
    highlights: [
      { value: 'Merit & Need', label: 'Scholarship Matching' },
      { value: 'Essay Help', label: 'Personal Statements' },
      { value: 'Deadlines', label: 'Early Alert Tracker' },
    ],
    overviewTitle: 'Discover Funding Opportunities You Qualify For',
    overviewDesc:
      'Thousands of students miss partial or full scholarships simply because they apply late or overlook essay guidelines. We help you identify and pitch strong funding applications.',
    offerings: [
      {
        icon: 'fa-search-dollar',
        title: 'Scholarship Discovery & Matching',
        desc: 'Identify university merit waivers, country grants, and private trust scholarships suited to your profile.',
      },
      {
        icon: 'fa-edit',
        title: 'Scholarship Essay Coaching',
        desc: 'Craft compelling leadership, community impact, and career-goal essays for funding committees.',
      },
      {
        icon: 'fa-clock',
        title: 'Deadline & Eligibility Mapping',
        desc: 'Track separate scholarship cutoffs alongside admission timelines so no window is missed.',
      },
      {
        icon: 'fa-percentage',
        title: 'Tuition & Loan Optimization',
        desc: 'Combine early-bird discounts, merit awards, and education loan guidance cleanly.',
      },
    ],
    process: [
      { step: '01', title: 'Eligibility Screening', desc: 'Review GPA, achievements, extracurriculars, and financial requirements.' },
      { step: '02', title: 'Funding Shortlist', desc: 'Compile matched government, institutional, and private scholarship options.' },
      { step: '03', title: 'Essay & Proof Packaging', desc: 'Draft essays, recommendation letters, and supporting income/merit certificates.' },
      { step: '04', title: 'Timely Submission', desc: 'Submit well ahead of priority scholarship deadlines and prepare for panels.' },
    ],
    idealFor: [
      'Meritorious students seeking 20% to 100% university tuition fee waivers',
      'Applicants aiming for national or international government scholarships',
      'Middle-income families planning affordable domestic or global higher education',
      'Students needing guidance on writing impactful scholarship essays',
    ],
    deliverables: [
      'Curated list of scholarships matched to your academic profile',
      'Deadline calendar prioritized by award value and eligibility',
      'Structured feedback on scholarship essays and motivation letters',
      'Document verification checklist for merit & financial claims',
    ],
    faqs: [
      {
        q: 'Do scholarships only go to students with 95%+ marks?',
        a: 'No. While merit awards reward high GPAs, many universities and foundations award funding for early applicants, specific regions, women in STEM, leadership, or financial need.',
      },
      {
        q: 'Are scholarship deadlines the same as admission deadlines?',
        a: 'Often scholarship deadlines close much earlier than regular admissions—sometimes 4 to 8 months before classes begin.',
      },
      {
        q: 'Can I apply for multiple scholarships at once?',
        a: 'Yes, applying to multiple university-specific and external scholarships increases your overall funding probability.',
      },
      {
        q: 'Do you help with both domestic and international scholarships?',
        a: 'Yes, we guide applicants for international university awards as well as national and state-level scholarship portals.',
      },
    ],
  },
  {
    slug: 'resume-building',
    badge: 'RESUME BUILDING',
    title: 'Professional Resume & Portfolio Building',
    navTitle: 'Resume Building',
    shortDesc: 'Professional resume writing',
    heroIntro:
      'Stand out in recruiter screenings with clean, ATS-friendly resumes, impact-driven project bullet points, and tailored LinkedIn & GitHub profiles built for modern hiring managers.',
    icon: 'fa-file-alt',
    color: '#6B2D86',
    highlights: [
      { value: 'ATS Ready', label: 'Recruiter Screened' },
      { value: 'Clean Layout', label: 'Role-Specific Format' },
      { value: 'LinkedIn', label: 'Profile Optimization' },
    ],
    overviewTitle: 'Turn Skills & Projects Into Interview Calls',
    overviewDesc:
      'Recruiters spend seconds scanning each resume, and automated ATS filters reject cluttered templates. We transform your raw education and project history into a sharp, results-focused CV.',
    offerings: [
      {
        icon: 'fa-check-double',
        title: 'ATS-Friendly Resume Structure',
        desc: 'Clean formatting with high-impact keywords that pass Applicant Tracking Systems effortlessly.',
      },
      {
        icon: 'fa-bullseye',
        title: 'Role-Tailored Bullet Writing',
        desc: 'Rewrite generic duties into clear, achievement-driven statements backed by skills and tools.',
      },
      {
        icon: 'fa-briefcase',
        title: 'Fresher & Project Highlighting',
        desc: 'Showcase academic projects, Zenith practical labs, certifications, and internships professionally.',
      },
      {
        icon: 'fa-share-alt',
        title: 'LinkedIn & Cover Letter Alignment',
        desc: 'Align your LinkedIn headline, About section, and cover letter template with your resume.',
      },
    ],
    process: [
      { step: '01', title: 'Skill & Role Audit', desc: 'Collect your education, computer skills, projects, and target job descriptions.' },
      { step: '02', title: 'Draft & Keyword Mapping', desc: 'Structure a clean layout packed with relevant industry keywords.' },
      { step: '03', title: '1-on-1 Review Edits', desc: 'Refine every section together to ensure accuracy you can confidently explain in interviews.' },
      { step: '04', title: 'Final PDF & Word Handover', desc: 'Receive editable and ATS-safe PDF formats plus LinkedIn profile optimization tips.' },
    ],
    idealFor: [
      'Freshers applying for their first office, accounting, IT, or design job',
      'Students applying for internships, fellowships, or university admissions',
      'Candidates switching into Web Development, Tally, or Digital Marketing',
      'Anyone getting few callbacks despite having strong practical skills',
    ],
    deliverables: [
      'ATS-compatible 1-page or 2-page resume in editable and PDF format',
      'Action-verb project & skill descriptions tailored to target jobs',
      'Editable cover letter template for email & job portals',
      'LinkedIn headline & summary improvement checklist',
    ],
    faqs: [
      {
        q: 'Why does ATS compatibility matter for a fresher resume?',
        a: 'Many companies use automated Applicant Tracking Systems to parse resumes. Complex tables, graphics, or columns can scramble text before a human ever sees it.',
      },
      {
        q: 'What can I put on my resume if I have zero job experience?',
        a: 'We highlight hands-on computer projects, practical coursework, Tally/Office assignments, certifications, typing speed, and college responsibilities cleanly.',
      },
      {
        q: 'How long should a student or fresher resume be?',
        a: 'A focused 1-page resume is ideal for freshers and candidates with under 3 years of experience.',
      },
      {
        q: 'Will I be able to edit the resume myself later?',
        a: 'Yes, you receive both the final PDF and an editable file along with guidance on updating it for future job applications.',
      },
    ],
  },
  {
    slug: 'interview-preparation',
    badge: 'INTERVIEW PREPARATION',
    title: 'Interview Preparation & Mock Rounds',
    navTitle: 'Interview Preparation',
    shortDesc: 'Mock interviews & tips',
    heroIntro:
      'Walk into HR, technical, and university admission interviews with real confidence. Practice live mock interviews, sharpen spoken communication, and get direct feedback on weak spots.',
    icon: 'fa-microphone',
    color: '#E11D48',
    highlights: [
      { value: 'Live Mocks', label: 'HR + Technical Rounds' },
      { value: 'Feedback', label: 'Body Language & Clarity' },
      { value: 'Q&A Bank', label: 'Common + Tricky Qs' },
    ],
    overviewTitle: 'Practice Under Real Conditions Before the Big Day',
    overviewDesc:
      'Knowing answers in your head is different from speaking clearly under interview pressure. Our structured mock sessions eliminate nervousness and refine how you present yourself.',
    offerings: [
      {
        icon: 'fa-user-friends',
        title: 'Simulated HR & Admission Mocks',
        desc: 'Realistic 1-on-1 interview rounds covering introductions, strengths, gaps, and career clarity.',
      },
      {
        icon: 'fa-code',
        title: 'Technical & Practical Q&A Drills',
        desc: 'Role-specific drills covering IT fundamentals, Web Dev, MS Office, Tally, and project defense.',
      },
      {
        icon: 'fa-comment-dots',
        title: 'Communication & Body Language Tips',
        desc: 'Actionable feedback on eye contact, voice pacing, structured answers, and professional etiquette.',
      },
      {
        icon: 'fa-clipboard-list',
        title: 'STAR Method Answer Framework',
        desc: 'Learn how to explain projects, challenges, and teamwork clearly using structured storytelling.',
      },
    ],
    process: [
      { step: '01', title: 'Target Role Briefing', desc: 'Share the job role, company, or admission interview format you are preparing for.' },
      { step: '02', title: 'Answer Structuring', desc: 'Prepare tailored responses for "Tell me about yourself", gaps, strengths, and project walkthroughs.' },
      { step: '03', title: 'Live Mock Interview', desc: 'Complete a timed simulated interview mirroring real HR, technical, or panel questioning.' },
      { step: '04', title: 'Scorecard & Refinement', desc: 'Review a detailed improvement scorecard and practice corrected responses immediately.' },
    ],
    idealFor: [
      'Students preparing for campus placements or first office/IT interviews',
      'Candidates nervous about speaking confidently in English or Hindi',
      'University & visa applicants facing panel or credibility interviews',
      'Technical learners who know skills but struggle to explain projects cleanly',
    ],
    deliverables: [
      'Live simulated interview session (HR + Technical / Admission)',
      'Personalized feedback scorecard on communication and clarity',
      'Refined "Tell me about yourself" and project pitch scripts',
      'Top 30 expected interview questions & answer frameworks',
    ],
    faqs: [
      {
        q: 'Can I practice interviews for non-IT roles like office admin or Tally operator?',
        a: 'Yes. We customize mock interviews for office administration, Tally accounting, customer support, web development, graphic design, and academic admissions.',
      },
      {
        q: 'I get nervous speaking during interviews. Will mock interviews actually help?',
        a: 'Yes—practicing real questions aloud in a supportive mock setting dramatically reduces anxiety and helps answers flow naturally.',
      },
      {
        q: 'Do you cover technical project explanation questions?',
        a: 'Yes, we practice explaining your projects, tools used, challenges solved, and what you learned so interviewers see genuine understanding.',
      },
      {
        q: 'Are university admission and visa interviews covered too?',
        a: 'Yes, applicants preparing for international university interviews or embassy credibility questions receive tailored mock rounds.',
      },
    ],
  },
];

const SERVICE_BY_SLUG = Object.fromEntries(CONSULTANCY_SERVICES.map((item) => [item.slug, item]));

export default function Consultancy() {
  const { serviceSlug } = useParams();
  const activeService = serviceSlug ? SERVICE_BY_SLUG[serviceSlug] || null : null;
  const activeKey = activeService ? activeService.slug : 'overview';

  return <ConsultancyContent key={activeKey} activeService={activeService} activeKey={activeKey} />;
}

function ConsultancyContent({ activeService, activeKey }) {
  const pageData = activeService || OVERVIEW_DATA;
  const [openFaq, setOpenFaq] = useState(0);
  const [inquiry, setInquiry] = useState({
    name: '',
    mobile: '',
    email: '',
    message: '',
  });
  const [inquiryError, setInquiryError] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeKey]);

  const otherServices = CONSULTANCY_SERVICES.filter((item) => item.slug !== activeKey);

  const directWhatsAppUrl = `https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(
    `Hello Sir,\nI would like consultancy guidance regarding *${pageData.title}* at Zenith Computer Academy. Please share available counseling slots.`
  )}`;

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiry.name.trim()) {
      setInquiryError('Please enter your full name.');
      return;
    }
    if (!/^\d{10}$/.test(inquiry.mobile.trim())) {
      setInquiryError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email.trim())) {
      setInquiryError('Please enter a valid email address.');
      return;
    }

    setInquiryError('');

    const text = [
      '*Consultancy Inquiry — Zenith Computer Academy*',
      '',
      `*Selected Service:* ${pageData.title}`,
      `- *Name:* ${inquiry.name.trim()}`,
      `- *Mobile:* ${inquiry.mobile.trim()}`,
      `- *Email:* ${inquiry.email.trim()}`,
      ...(inquiry.message.trim() ? [`- *Query:* ${inquiry.message.trim()}`] : []),
    ].join('\n');

    window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <main style={{ fontFamily: "'Ek Mukta','Segoe UI',system-ui,sans-serif", background: '#FFFFFF' }}>
      <style>{`
        .cons-nav-pill {
          transition: all 0.22s ease;
          text-decoration: none;
        }
        .cons-nav-pill:hover {
          transform: translateY(-2px);
          border-color: #74348F !important;
        }
        .cons-card {
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .cons-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 34px rgba(100, 38, 126, 0.12) !important;
          border-color: #C7B6DC !important;
        }
        .cons-input {
          width: 100%;
          padding: 11px 14px;
          border-radius: 10px;
          border: 1.5px solid #C7B6DC;
          color: #64267E;
          background: #FFFFFF;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .cons-input::placeholder {
          color: #9E95AD;
        }
        .cons-input:focus {
          border-color: #74348F;
          box-shadow: 0 0 0 3px rgba(116, 52, 143, 0.15);
        }
      `}</style>

      {/* ═══════════ SERVICE SWITCHER STRIP ═══════════ */}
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
              to="/consultancy"
              className="cons-nav-pill rounded-pill px-3 py-1 fw-bold"
              style={{
                fontSize: '0.8rem',
                background: activeKey === 'overview' ? '#74348F' : '#FFFFFF',
                color: activeKey === 'overview' ? '#FFFFFF' : '#64267E',
                border: `1.5px solid ${activeKey === 'overview' ? '#74348F' : '#C7B6DC'}`,
              }}
            >
              <i className="fas fa-th-large me-1"></i>All Consultancy
            </Link>

            {CONSULTANCY_SERVICES.map((item) => {
              const isActive = activeKey === item.slug;
              return (
                <Link
                  key={item.slug}
                  to={`/consultancy/${item.slug}`}
                  className="cons-nav-pill rounded-pill px-3 py-1 fw-bold"
                  style={{
                    fontSize: '0.8rem',
                    background: isActive ? `linear-gradient(135deg, ${item.color}, #7C3899)` : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#64267E',
                    border: `1.5px solid ${isActive ? item.color : '#C7B6DC'}`,
                    boxShadow: isActive ? '0 4px 12px rgba(116,52,143,0.25)' : 'none',
                  }}
                >
                  <i className={`fas ${item.icon} me-1`}></i>
                  {item.navTitle}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ HERO SECTION ═══════════ */}
      <section
        style={{
          background: 'linear-gradient(135deg, #FFFFFF 0%, #DED7EC 62%, rgba(199,182,220,0.48) 100%)',
          padding: '48px 0 56px',
          borderBottom: '1px solid #C7B6DC',
        }}
      >
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-3">
            <ol className="breadcrumb mb-0" style={{ fontSize: '0.82rem' }}>
              <li className="breadcrumb-item">
                <Link to="/" style={{ color: '#74348F', textDecoration: 'none', fontWeight: 600 }}>
                  Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/consultancy" style={{ color: '#74348F', textDecoration: 'none', fontWeight: 600 }}>
                  Consultancy
                </Link>
              </li>
              {activeService && (
                <li className="breadcrumb-item active" style={{ color: '#E11D48', fontWeight: 700 }} aria-current="page">
                  {activeService.navTitle}
                </li>
              )}
            </ol>
          </nav>

          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span
                className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #C7B6DC',
                  color: pageData.color,
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '1px',
                }}
              >
                <i className={`fas ${pageData.icon}`}></i>
                {pageData.badge}
              </span>

              <h1 className="fw-800 mb-3" style={{ color: '#64267E', fontSize: 'clamp(1.85rem, 3.8vw, 2.75rem)', lineHeight: 1.2 }}>
                {pageData.title}
              </h1>

              <p className="mb-4" style={{ color: '#6B2D86', fontSize: '1.02rem', lineHeight: 1.75, maxWidth: 640 }}>
                {pageData.heroIntro}
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a
                  href="#consultancy-inquiry"
                  className="btn rounded-pill px-4 py-2 fw-bold"
                  style={{
                    background: 'linear-gradient(135deg, #E11D48, #74348F)',
                    color: '#FFFFFF',
                    border: 'none',
                    boxShadow: '0 6px 20px rgba(225, 29, 72, 0.28)',
                  }}
                >
                  <i className="fas fa-calendar-check me-2"></i>Book Free Counseling
                </a>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn rounded-pill px-4 py-2 fw-bold"
                  style={{
                    background: '#FFFFFF',
                    color: '#74348F',
                    border: '1.5px solid #C7B6DC',
                  }}
                >
                  <i className="fab fa-whatsapp me-2" style={{ color: '#25D366' }}></i>WhatsApp Advisor
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div
                className="rounded-4 p-4"
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid #C7B6DC',
                  boxShadow: '0 14px 40px rgba(100, 38, 126, 0.1)',
                }}
              >
                <div className="d-flex align-items-center gap-3 mb-4 pb-3" style={{ borderBottom: '1px solid #DED7EC' }}>
                  <div
                    className="d-flex align-items-center justify-content-center rounded-4 flex-shrink-0"
                    style={{
                      width: 58,
                      height: 58,
                      background: `linear-gradient(135deg, ${pageData.color}, #7C3899)`,
                      color: '#FFFFFF',
                      fontSize: '1.5rem',
                    }}
                  >
                    <i className={`fas ${pageData.icon}`}></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#E11D48', letterSpacing: '1px' }}>
                      ACTIVE TRACK
                    </div>
                    <h2 className="h5 fw-800 mb-0" style={{ color: '#64267E' }}>
                      {activeService ? activeService.navTitle : 'All Consultancy Programs'}
                    </h2>
                    <small style={{ color: '#9E95AD' }}>{pageData.shortDesc}</small>
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  {pageData.highlights.map((hl) => (
                    <div key={hl.label} className="col-4">
                      <div
                        className="rounded-3 p-2 text-center h-100"
                        style={{ background: 'rgba(222,215,236,0.45)', border: '1px solid #DED7EC' }}
                      >
                        <div className="fw-800" style={{ color: pageData.color, fontSize: '0.92rem' }}>
                          {hl.value}
                        </div>
                        <small style={{ color: '#9E95AD', fontSize: '0.68rem', display: 'block', lineHeight: 1.3 }}>
                          {hl.label}
                        </small>
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="rounded-3 p-3 d-flex align-items-center justify-content-between gap-2"
                  style={{ background: 'rgba(116, 52, 143, 0.06)', border: '1px dashed #C7B6DC' }}
                >
                  <div style={{ fontSize: '0.82rem', color: '#64267E', fontWeight: 600 }}>
                    <i className="fas fa-phone-alt me-2" style={{ color: '#E11D48' }}></i>
                    Counseling Helpline: <strong>+91 92631 20049</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ WHAT WE COVER / OFFERINGS ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="d-inline-block px-3 py-1 rounded-pill mb-2"
              style={{ background: 'rgba(225,29,72,0.08)', color: '#E11D48', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '1px' }}
            >
              WHAT WE OFFER
            </span>
            <h2 className="fw-800 mb-2" style={{ color: '#64267E' }}>
              {pageData.overviewTitle}
            </h2>
            <p style={{ color: '#9E95AD', maxWidth: 640, margin: '0 auto', lineHeight: 1.7 }}>
              {pageData.overviewDesc}
            </p>
          </div>

          <div className="row g-4">
            {pageData.offerings.map((item, idx) => (
              <div key={item.title} className="col-md-6 col-lg-3">
                <div
                  className="cons-card rounded-4 p-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DED7EC',
                    boxShadow: '0 4px 18px rgba(100, 38, 126, 0.06)',
                  }}
                >
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: 52,
                      height: 52,
                      background: idx % 2 === 0 ? '#DED7EC' : 'rgba(225,29,72,0.1)',
                      color: idx % 2 === 0 ? '#74348F' : '#E11D48',
                      fontSize: '1.25rem',
                    }}
                  >
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h3 className="h6 fw-800 mb-2" style={{ color: '#64267E' }}>
                    {item.title}
                  </h3>
                  <p className="mb-0" style={{ color: '#9E95AD', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ STEP-BY-STEP PROCESS ═══════════ */}
      <section className="py-5" style={{ background: 'rgba(222,215,236,0.35)', borderTop: '1px solid #DED7EC', borderBottom: '1px solid #DED7EC' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="d-inline-block px-3 py-1 rounded-pill mb-2"
              style={{ background: '#FFFFFF', border: '1px solid #C7B6DC', color: '#74348F', fontSize: '0.74rem', fontWeight: 800, letterSpacing: '1px' }}
            >
              HOW IT WORKS
            </span>
            <h2 className="fw-800 mb-0" style={{ color: '#64267E' }}>
              4-Step Guided <span style={{ color: '#E11D48' }}>Process</span>
            </h2>
          </div>

          <div className="row g-4">
            {pageData.process.map((item) => (
              <div key={item.step} className="col-md-6 col-lg-3">
                <div
                  className="rounded-4 p-4 h-100 position-relative"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #C7B6DC',
                    boxShadow: '0 4px 16px rgba(100, 38, 126, 0.05)',
                  }}
                >
                  <span
                    className="d-inline-block rounded-pill px-3 py-1 mb-3 fw-800"
                    style={{ background: 'linear-gradient(135deg, #74348F, #E11D48)', color: '#FFFFFF', fontSize: '0.78rem' }}
                  >
                    STEP {item.step}
                  </span>
                  <h3 className="h6 fw-800 mb-2" style={{ color: '#64267E' }}>
                    {item.title}
                  </h3>
                  <p className="mb-0" style={{ color: '#9E95AD', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ IDEAL FOR & DELIVERABLES ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div
                className="rounded-4 p-4 h-100"
                style={{
                  background: '#FFFFFF',
                  border: '1.5px solid #DED7EC',
                  boxShadow: '0 6px 24px rgba(100,38,126,0.06)',
                }}
              >
                <h3 className="h5 fw-800 mb-3" style={{ color: '#64267E' }}>
                  <i className="fas fa-users me-2" style={{ color: '#74348F' }}></i>
                  Who Should Choose This?
                </h3>
                <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                  {pageData.idealFor.map((point) => (
                    <li key={point} className="d-flex align-items-start gap-2" style={{ color: '#6B2D86', fontSize: '0.92rem' }}>
                      <i className="fas fa-check-circle mt-1 flex-shrink-0" style={{ color: '#74348F' }}></i>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="rounded-4 p-4 h-100"
                style={{
                  background: 'linear-gradient(135deg, rgba(222,215,236,0.45), #FFFFFF)',
                  border: '1.5px solid #C7B6DC',
                  boxShadow: '0 6px 24px rgba(100,38,126,0.06)',
                }}
              >
                <h3 className="h5 fw-800 mb-3" style={{ color: '#64267E' }}>
                  <i className="fas fa-clipboard-check me-2" style={{ color: '#E11D48' }}></i>
                  What You Receive
                </h3>
                <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                  {pageData.deliverables.map((item) => (
                    <li key={item} className="d-flex align-items-start gap-2" style={{ color: '#6B2D86', fontSize: '0.92rem' }}>
                      <i className="fas fa-star mt-1 flex-shrink-0" style={{ color: '#E11D48' }}></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ QUICK CONSULTATION FORM ═══════════ */}
      <section
        id="consultancy-inquiry"
        className="py-5"
        style={{ background: 'linear-gradient(135deg, #64267E, #74348F, #6B2D86)' }}
      >
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-5 text-white">
              <span
                className="d-inline-block px-3 py-1 rounded-pill mb-3"
                style={{ background: 'rgba(253, 224, 71, 0.18)', color: '#FDE047', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1px' }}
              >
                GET EXPERT HELP
              </span>
              <h2 className="fw-800 mb-3">
                Request Guidance for {activeService ? activeService.navTitle : 'Consultancy'}
              </h2>
              <p style={{ color: '#DED7EC', lineHeight: 1.75, fontSize: '0.95rem' }}>
                Share your contact details and our counselor at Zenith Academy will connect with you on WhatsApp (+91 92631 20049) with a tailored plan.
              </p>
              <div className="d-flex flex-column gap-2 mt-4" style={{ fontSize: '0.9rem', color: '#DED7EC' }}>
                <div>
                  <i className="fas fa-check me-2" style={{ color: '#FDE047' }}></i>Free initial profile review
                </div>
                <div>
                  <i className="fas fa-check me-2" style={{ color: '#FDE047' }}></i>No obligation consultation
                </div>
                <div>
                  <i className="fas fa-check me-2" style={{ color: '#FDE047' }}></i>Fast WhatsApp confirmation
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="rounded-4 p-4 p-sm-5" style={{ background: '#FFFFFF', boxShadow: '0 20px 50px rgba(30,10,45,0.3)' }}>
                <h3 className="h5 fw-800 mb-3" style={{ color: '#64267E' }}>
                  Book Your Free Session — <span style={{ color: '#E11D48' }}>{pageData.title}</span>
                </h3>

                {inquiryError && (
                  <div
                    role="alert"
                    className="rounded-3 px-3 py-2 mb-3 fw-semibold"
                    style={{ background: 'rgba(225,29,72,0.08)', border: '1px solid rgba(225,29,72,0.35)', color: '#E11D48', fontSize: '0.85rem' }}
                  >
                    <i className="fas fa-exclamation-circle me-2"></i>
                    {inquiryError}
                  </div>
                )}

                <form onSubmit={handleInquirySubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.82rem' }}>
                        Full Name *
                      </label>
                      <input
                        className="cons-input"
                        required
                        value={inquiry.name}
                        onChange={(e) => setInquiry((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.82rem' }}>
                        Mobile Number *
                      </label>
                      <input
                        className="cons-input"
                        type="tel"
                        required
                        maxLength={10}
                        value={inquiry.mobile}
                        onChange={(e) =>
                          setInquiry((prev) => ({
                            ...prev,
                            mobile: e.target.value.replace(/\D/g, '').slice(0, 10),
                          }))
                        }
                        placeholder="10-digit WhatsApp number"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.82rem' }}>
                        Email Address *
                      </label>
                      <input
                        className="cons-input"
                        type="email"
                        required
                        value={inquiry.email}
                        onChange={(e) => setInquiry((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="student@email.com"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold" style={{ color: '#64267E', fontSize: '0.82rem' }}>
                        Your Goal / Questions (Optional)
                      </label>
                      <textarea
                        className="cons-input"
                        rows={2}
                        value={inquiry.message}
                        onChange={(e) => setInquiry((prev) => ({ ...prev, message: e.target.value }))}
                        placeholder={`Ask anything about ${activeService ? activeService.navTitle : 'our consultancy services'}...`}
                        style={{ resize: 'vertical' }}
                      />
                    </div>
                    <div className="col-12 mt-3">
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
                        <i className="fab fa-whatsapp me-2"></i>Send Inquiry on WhatsApp
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICE FAQS ═══════════ */}
      <section className="py-5" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-800 mb-1" style={{ color: '#64267E' }}>
              Frequently Asked Questions
            </h2>
            <p style={{ color: '#9E95AD', fontSize: '0.92rem' }}>
              Common answers about {activeService ? activeService.navTitle : 'Zenith Consultancy'}
            </p>
          </div>

          <div className="mx-auto d-flex flex-column gap-3" style={{ maxWidth: 800 }}>
            {pageData.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-4 overflow-hidden"
                  style={{
                    border: `1.5px solid ${isOpen ? '#74348F' : '#DED7EC'}`,
                    background: '#FFFFFF',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-100 border-0 bg-transparent d-flex align-items-center justify-content-between text-start p-3 p-sm-4 fw-bold"
                    style={{ color: '#64267E', fontSize: '0.96rem', cursor: 'pointer' }}
                  >
                    <span>{faq.q}</span>
                    <i
                      className={`fas fa-chevron-down flex-shrink-0 ms-3`}
                      style={{
                        color: isOpen ? '#E11D48' : '#74348F',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    ></i>
                  </button>
                  {isOpen && (
                    <div className="px-3 px-sm-4 pb-3 pb-sm-4" style={{ color: '#9E95AD', fontSize: '0.9rem', lineHeight: 1.7 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ EXPLORE OTHER CONSULTANCY TRACKS ═══════════ */}
      <section className="py-5" style={{ background: 'rgba(222,215,236,0.32)', borderTop: '1px solid #DED7EC' }}>
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
            <div>
              <h2 className="h4 fw-800 mb-1" style={{ color: '#64267E' }}>
                {activeService ? 'Explore Other Consultancy Options' : 'All 6 Consultancy Programs'}
              </h2>
              <p className="mb-0" style={{ color: '#9E95AD', fontSize: '0.88rem' }}>
                Click any option below to switch topic and URL directly
              </p>
            </div>
            {activeService && (
              <Link
                to="/consultancy"
                className="btn rounded-pill px-4 py-2 fw-bold"
                style={{ background: '#FFFFFF', color: '#74348F', border: '1.5px solid #C7B6DC', fontSize: '0.84rem' }}
              >
                View All Services
              </Link>
            )}
          </div>

          <div className="row g-3">
            {otherServices.map((item) => (
              <div key={item.slug} className="col-md-6 col-lg-4">
                <Link
                  to={`/consultancy/${item.slug}`}
                  className="cons-card d-block text-decoration-none rounded-4 p-4 h-100"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #DED7EC',
                    boxShadow: '0 4px 16px rgba(100,38,126,0.05)',
                  }}
                >
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: 46,
                        height: 46,
                        background: `${item.color}16`,
                        color: item.color,
                        fontSize: '1.15rem',
                      }}
                    >
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <div>
                      <h3 className="h6 fw-800 mb-1" style={{ color: '#64267E' }}>
                        {item.navTitle}
                      </h3>
                      <p className="mb-2" style={{ color: '#9E95AD', fontSize: '0.84rem', lineHeight: 1.5 }}>
                        {item.shortDesc}
                      </p>
                      <span style={{ color: '#E11D48', fontSize: '0.8rem', fontWeight: 700 }}>
                        Explore <i className="fas fa-arrow-right ms-1"></i>
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
