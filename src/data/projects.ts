export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'live' | 'github';
  tag: string;
  stack: string[];
  description: string;
  highlights: string[];
  screenshot?: string;
  liveUrl?: string;
  githubUrl: string;
  status: string;
  featuredOnHome?: boolean;
}

export const liveDeployedProjects: ProjectItem[] = [
  {
    id: 'ca-firm',
    title: 'CA Firm',
    subtitle: 'Chartered Accountants Web Platform',
    category: 'live',
    tag: 'Full-Stack · Vercel',
    stack: ['TypeScript', 'React.js', 'REST APIs', 'Vercel'],
    description:
      'Enterprise web platform for Jitender Khushi & Associates offering Audit, Taxation, Risk Management, and Business Advisory with custom API endpoints and consultation workflows.',
    highlights: [
      'Structured service, industry, and leadership showcases',
      'Consultation scheduling & inquiry API endpoints',
      'Clean editorial typography with responsive layout',
    ],
    screenshot: '/projects/ca-firm.png',
    liveUrl: 'https://ca-firm-liart.vercel.app/',
    githubUrl: 'https://github.com/srakshitha0802/CA-firm',
    status: 'Live',
    featuredOnHome: true,
  },
  {
    id: 'amora',
    title: 'Amora',
    subtitle: 'Personalised & Corporate Gifting Platform',
    category: 'live',
    tag: 'Belvo Ventures · Live',
    stack: ['TypeScript', 'React.js', 'Node.js', 'E2E Tests'],
    description:
      'Full-stack gifting studio supporting B2B corporate merchandise and B2C personal keepsakes with enquiry cart workflows, hardened backend runtime, and E2E verification.',
    highlights: [
      'B2B Corporate Studio & B2C Keepsakes catalogue flows',
      'Enquiry cart, WhatsApp catalogue integration, and high-contrast UI',
      'End-to-end tested backend runtime and Vercel routing',
    ],
    screenshot: '/projects/amora.png',
    liveUrl: 'https://amora-rho-tawny.vercel.app/',
    githubUrl: 'https://github.com/srakshitha0802/Amora',
    status: 'Live',
    featuredOnHome: true,
  },
  {
    id: 'iss-tracker',
    title: 'ISS Tracker',
    subtitle: 'Real-Time Satellite Telemetry & Ground Track',
    category: 'live',
    tag: 'Next.js · Live',
    stack: ['Next.js', 'JavaScript', 'REST APIs', 'CARTO', 'OpenStreetMap'],
    description:
      'Interactive space telemetry dashboard tracking the International Space Station (NORAD #25544) in real time with velocity, altitude, solar status, and CARTO/OpenStreetMap mapping.',
    highlights: [
      'Live orbital telemetry: latitude, longitude, Mach speed, and footprint',
      'Interactive ground track map with CARTO and OpenStreetMap layers',
      'Orbital pass simulation and auto-tracking controls',
    ],
    screenshot: '/projects/iss-tracker.png',
    liveUrl: 'https://iss-tracker-zeta-seven.vercel.app/',
    githubUrl: 'https://github.com/srakshitha0802/ISS-tracker',
    status: 'Live',
    featuredOnHome: true,
  },
  {
    id: 'oralix',
    title: 'Oralix',
    subtitle: 'Dental Clinic Management & AI Studio',
    category: 'live',
    tag: 'Belvo Ventures · Live',
    stack: ['TypeScript', 'React.js', 'Gemini AI', 'Authentication'],
    description:
      'Comprehensive dental clinic platform featuring appointment booking, reception & doctor portals, an AI Brand Creative Studio, Gemini-powered assistant, and hardened API endpoints.',
    highlights: [
      'Reception desk & role-based sign-in portals',
      'Integrated Gemini AI chatbot and Brand Creative Studio',
      'Hardened REST endpoints and responsive clinical UX',
    ],
    screenshot: '/projects/oralix.png',
    liveUrl: 'https://oralix-peach.vercel.app/',
    githubUrl: 'https://github.com/srakshitha0802/Oralix',
    status: 'Live',
    featuredOnHome: true,
  },
  {
    id: 'hridayam',
    title: 'Hridayam',
    subtitle: 'Next-Gen Career EdTech Platform',
    category: 'live',
    tag: 'Belvo Ventures · Live',
    stack: ['TypeScript', 'React.js', 'AI Chatbot', 'Command Palette'],
    description:
      'Full-stack EdTech platform by Belvo Ventures featuring Student Hub, Admin & Mentor portals, an AI Career Advisor chatbot, curriculum downloads, and a Cmd+K command palette.',
    highlights: [
      'Dedicated Student Hub and Admin/Mentor portals',
      'Interactive AI Career Advisor and Cmd+K quick-find navigation',
      'Responsive glassmorphic UI with lead capture workflows',
    ],
    screenshot: '/projects/hridayam.png',
    liveUrl: 'https://hridayam-pi.vercel.app/',
    githubUrl: 'https://github.com/srakshitha0802/hridayam',
    status: 'Live',
    featuredOnHome: true,
  },
  {
    id: 'interior-design',
    title: 'Interior Design',
    subtitle: 'Archaic Form — Architecture & Bespoke Studio',
    category: 'live',
    tag: 'Design Studio · Live',
    stack: ['TypeScript', 'React.js', 'Tailwind CSS', 'Vercel'],
    description:
      'Architectural & bespoke interior design showcase featuring an interactive material specimen switcher, curated project folio, studio process walkthrough, and client inquiry flows.',
    highlights: [
      'Interactive tactile material specimen switcher',
      'Editorial architecture & bespoke furniture showcase',
      'Zero-config dual-base Vercel deployment',
    ],
    screenshot: '/projects/interior-design.png',
    liveUrl: 'https://interior-design-kappa-smoky.vercel.app/',
    githubUrl: 'https://github.com/srakshitha0802/Interior-Design',
    status: 'Live',
    featuredOnHome: true,
  },
];

export const githubProjects: ProjectItem[] = [
  {
    id: 'moodverse',
    title: 'Moodverse',
    subtitle: 'AI Mood Analysis & Digital Therapy Platform',
    category: 'github',
    tag: 'RTIH Future Founder',
    stack: ['React.js', 'Node.js', 'TypeScript', 'DistilBERT', 'NLP'],
    description:
      'NLP-powered mental wellness and sentiment analysis platform using DistilBERT to detect mood patterns from user journaling; selected as a Future Founder by Ratan Tata Innovation Hub (RTIH).',
    highlights: [
      'DistilBERT NLP sentiment and mood pattern classification',
      'Selected as a Future Founder by Ratan Tata Innovation Hub (RTIH)',
      'Empathetic mood tracking and wellness insights dashboard',
    ],
    githubUrl: 'https://github.com/srakshitha0802/Moodverse',
    status: 'Featured',
    featuredOnHome: true,
  },
  {
    id: 'internship-portal',
    title: 'Internship & Mentorship Portal',
    subtitle: 'AI-Assisted Collaboration Platform · IncuxAI',
    category: 'github',
    tag: 'Full-Stack · AI',
    stack: ['React.js', 'TypeScript', 'Node.js', 'REST APIs', 'MongoDB'],
    description:
      'Centralized internship management platform enabling intern onboarding, task allocation, progress tracking, mentor collaboration, AI assistance, and automated certification.',
    highlights: [
      'Intern onboarding, task tracking, and mentor evaluation workflows',
      'AI-powered assistance and automated performance reporting',
      'Built with modular React.js, TypeScript, and RESTful APIs',
    ],
    githubUrl:
      'https://github.com/srakshitha0802/Internship-management-Collaboration-and-Mentorship-Portal-',
    status: 'Open Source',
    featuredOnHome: true,
  },
  {
    id: 'cybershield',
    title: 'CyberShield',
    subtitle: 'Digital Cyber-Crime Detection Platform',
    category: 'github',
    tag: 'Security · TypeScript',
    stack: ['TypeScript', 'React.js', 'Security Analytics'],
    description:
      'Web application designed to detect, analyze, and report digital cyber crimes with structured threat indicators and user protection workflows.',
    highlights: [
      'Digital threat & cyber-crime detection workflows',
      'Type-safe TypeScript frontend architecture',
    ],
    githubUrl: 'https://github.com/srakshitha0802/CyberShield',
    status: 'Open Source',
    featuredOnHome: true,
  },
  {
    id: 'forest-guardian',
    title: 'Forest Guardian',
    subtitle: 'Multi-Role Conservation Field App',
    category: 'github',
    tag: 'Mobile · Multi-Role',
    stack: ['TypeScript', 'React Native', 'Role-Based Access'],
    description:
      'Single-codebase, multi-role mobile application built for Forest Officers, Range Officers, and Administrators with dedicated role-based operational screens.',
    highlights: [
      'Unified Android/iOS codebase with role-based permissions',
      'Tailored workflows for Field Officers, Range Officers, and Admins',
    ],
    githubUrl: 'https://github.com/srakshitha0802/forest-guardian',
    status: 'Open Source',
    featuredOnHome: true,
  },
  {
    id: 'bah-digital-twin',
    title: 'BAH — Digital Twin of India',
    subtitle: 'AI-Powered Geospatial Digital Twin',
    category: 'github',
    tag: 'AI · Digital Twin',
    stack: ['TypeScript', 'AI/ML', 'Visualization'],
    description:
      'AI-powered digital twin platform modeling national-scale data insights and interactive analytics across India.',
    highlights: [
      'AI-driven analytics and interactive digital twin modeling',
      'Modern TypeScript web architecture',
    ],
    githubUrl: 'https://github.com/srakshitha0802/BAH',
    status: 'Open Source',
  },
  {
    id: 'entresst-ai',
    title: 'Entresst-AI',
    subtitle: 'Client-Side AI Career Advisor',
    category: 'github',
    tag: 'Next.js · TensorFlow.js',
    stack: ['Next.js', 'TypeScript', 'TensorFlow.js'],
    description:
      'AI career recommendation engine performing client-side ML inference for low-latency personalized career guidance.',
    highlights: [
      'Client-side TensorFlow.js inference for privacy and speed',
      'Skill matching and career path scoring',
    ],
    githubUrl: 'https://github.com/srakshitha0802/Entresst-AI-',
    status: 'Open Source',
  },
  {
    id: 'mandisense',
    title: 'MandiSense',
    subtitle: 'Agricultural Market Intelligence',
    category: 'github',
    tag: 'AgriTech · TypeScript',
    stack: ['TypeScript', 'React.js', 'Node.js', 'Analytics'],
    description:
      'Platform giving informal agricultural markets a collective memory through real-time commodity price insights and trend tracking.',
    highlights: [
      'Commodity price tracking for farmers and informal markets',
      'Mobile-first, low-bandwidth friendly interface',
    ],
    githubUrl: 'https://github.com/srakshitha0802/MandiSense',
    status: 'Open Source',
  },
  {
    id: 'ai-timetable',
    title: 'AI Timetable Generator',
    subtitle: 'NEP 2020 Automated Scheduling Engine',
    category: 'github',
    tag: 'Python · AI Scheduling',
    stack: ['Python', 'Flask', 'React.js', 'Optimization'],
    description:
      'Web-based AI timetable generator built for NEP 2020 compliance with automated multi-constraint conflict resolution.',
    highlights: [
      'NEP 2020 curriculum & credit constraint support',
      'Automated conflict resolution and schedule export',
    ],
    githubUrl: 'https://github.com/srakshitha0802/ai-timetable-generator',
    status: 'Open Source',
  },
  {
    id: 'docspot',
    title: 'DocSpot',
    subtitle: 'Healthcare Appointment Booking Platform',
    category: 'github',
    tag: 'Full-Stack · HealthTech',
    stack: ['JavaScript', 'React.js', 'Node.js', 'MongoDB'],
    description:
      'Full-stack healthcare booking platform streamlining doctor discovery, slot scheduling, and patient appointment workflows.',
    highlights: [
      'Seamless doctor-patient appointment scheduling',
      'Full-stack REST API and database integration',
    ],
    githubUrl:
      'https://github.com/srakshitha0802/docspot-seamless-appointment-booking-for-health',
    status: 'Open Source',
  },
];

export const allProjects: ProjectItem[] = [...liveDeployedProjects, ...githubProjects];
