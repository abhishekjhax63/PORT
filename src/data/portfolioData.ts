import halftonePortraitImg from '../assets/images/abhishek_halftone_portrait_1798792176333.jpg';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  url: string;
  secondaryUrl?: string;
  category: 'AI & Safety' | 'Platforms' | 'Events' | 'Health & Agri' | 'Education' | 'Concepts';
  featured?: boolean;
  year: string;
  role: string;
  metrics: string[];
  stack: string[];
  accentColor: string;
  surfaceBg: string;
  screenshots: {
    src: string;
    label: string;
    urlLabel: string;
  }[];
  highlights: string[];
}

export interface JourneyMilestone {
  id: string;
  title: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  details: string[];
  brandType: 'amity' | 'aws' | 'ambassador' | 'hackathon' | 'certifications';
  badgeLabel: string;
  metricHighlight: string;
}

export interface SkillTool {
  id: string;
  name: string;
  category: 'Languages' | 'Frontend' | 'Cloud & AI' | 'Tools & Craft';
  level: string;
  usage: string;
  iconUrl?: string;
  fallbackSymbol: string;
  brandColor: string;
}

export interface CommunityPin {
  id: string;
  city: string;
  label: string;
  metric: string;
  detail: string;
  quote: string;
  attribution: string;
  x: number; // % on map viewBox 1000x480
  y: number;
  image?: string;
  accent: string;
  cardOffset: { x: number; y: number };
}

export const PROFILE = {
  name: 'Abhishek Kumar',
  shortName: 'ABHISHEK',
  roleLine: 'B.Tech CSE (Core) · Amity University Patna',
  bio: 'First-year computer science builder shipping full-stack web products, AI prototypes, and campus tech communities from Patna, Bihar.',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_12.18.40_431dd11e.jpeg',
  cutoutPortraitUrl: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_12.18.40-Photoroom_c2c28d1c.png',
  halftonePortraitUrl: halftonePortraitImg,
  cvFormalPdf: '/assets/aistudio/Abhishek_Kumar__1__1b8eba2f.pdf',
  cvVisualPdf: '/assets/aistudio/Abhishek_Kumar_CV_Regular_afde76b9.pdf',
  primaryEmail: 'abhishekjhax63@gmail.com',
  secondaryEmail: 'netabhishek896@gmail.com',
  phone: '+91 9155829283',
  location: 'Patna, Bihar, India',
  formshalaUrl: 'https://formshala.in',
  githubUrl: 'https://github.com/abhishekjhax63',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Abhishek%20Kumar%20Amity%20University%20Patna',
  amityLogoCandidates: [
    '/assets/aistudio/Amity_University_logo_63c6749a.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/4/45/Amity_University_logo.png/220px-Amity_University_logo.png',
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Amity_University_logo.svg/240px-Amity_University_logo.svg.png',
  ],
  heroMetrics: [
    { value: '4×', label: 'Hackathon Winner' },
    { value: '30K+', label: 'Monthly Clicks' },
    { value: '50M+', label: 'Content Views' },
  ],
};

export const HERO_WORDS = ['ABHISHEK', 'BUILDER', 'HACKATHONS'];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'formshala',
    index: '01',
    title: 'Formshala',
    tagline: 'Online document, photo & OMR maker tools',
    description:
      'Complete browser-based digital service desk for Indian students and everyday creators — 64+ live tools including Marriage Biodata, Shaadi Card Maker, OMR Sheet Maker, and ID Card Maker. Powered FormSetu to 20,000+ audience traffic in September 2026.',
    url: 'https://formshala.in',
    secondaryUrl: 'https://formshala.vercel.app/',
    category: 'Platforms',
    featured: true,
    year: '2026',
    role: 'Founder & Full-Stack Builder',
    metrics: ['30K+ monthly clicks', '64 live tools', 'FormSetu: 20K+ traffic (Sept 2026)'],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Vercel'],
    accentColor: '#E11D48',
    surfaceBg: '#12080A',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.47.37_a8d2e4c5.png',
        label: 'Formshala Home & Popular Tools',
        urlLabel: 'formshala.vercel.app',
      },
    ],
    highlights: [
      'Private in-browser document & photo processing with zero forced uploads',
      'Built OMR Sheet Maker, ID Card Studio, Marriage Biodata & Shaadi Card flows',
      'Scaled organically to 30K monthly website clicks across India',
    ],
  },
  {
    id: 'medpal',
    index: '02',
    title: 'MedPal / Medaster',
    tagline: 'Emergency SOS, blood bank & accessible care',
    description:
      'Dual health-tech ecosystem combining Medaster (intelligent healthcare platform uniting doctors, hospitals, beds, and AI insights) with MedPal Blood Bank (real-time blood donor discovery, emergency SOS, and accessible care flows).',
    url: 'https://web-drme.vercel.app/',
    secondaryUrl: 'https://medipal-chi.vercel.app/blood-bank',
    category: 'Health & Agri',
    featured: true,
    year: '2026',
    role: 'Product Designer & Developer',
    metrics: ['SOS + Blood Bridge', 'AI Doctor Concept', 'Hackathon Showcase'],
    stack: ['React', 'TypeScript', 'UI/UX', 'Health APIs'],
    accentColor: '#B8974E',
    surfaceBg: '#0B1622',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.48.06_d7aff70e.png',
        label: 'Medaster Healthcare Hero',
        urlLabel: 'web-drme.vercel.app',
      },
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.50.00_0d4401aa.png',
        label: 'MedPal Blood Bank & Donor Network',
        urlLabel: 'medipal-chi.vercel.app/blood-bank',
      },
    ],
    highlights: [
      'Emergency SOS quick-trigger with ambulance and bed discovery interface',
      'Verified blood donor matching and ABO/Rh guidance inside MedPal',
      'Hackathon demo mode allowing instant judge walkthroughs',
    ],
  },
  {
    id: 'roadnet-ai',
    index: '03',
    title: 'RoadNet AI',
    tagline: 'AI road-safety hazard & pothole scanner',
    description:
      'Computer-vision road safety prototype analyzing live rear-camera road frames or uploaded photos with YOLOv8 area-ratio severity scoring (Low / Medium / High) and projected GPS tagging for local civic authorities.',
    url: 'https://roadnet-ai.vercel.app/',
    category: 'AI & Safety',
    featured: true,
    year: '2026',
    role: 'AI Prototyping & Frontend Lead',
    metrics: ['YOLOv8 + Vision AI', 'GPS Hazard Tagging', 'Authority Radar UI'],
    stack: ['React', 'Vision AI', 'Geolocation', 'Tailwind CSS'],
    accentColor: '#EAB308',
    surfaceBg: '#181A1F',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.50.37_5d125fd3.png',
        label: 'AI Road Hazard Scanner',
        urlLabel: 'roadnet-ai.vercel.app',
      },
    ],
    highlights: [
      'On-demand frame capture preserves privacy — no continuous video storage',
      'Projected GPS tagging (Patna corridor demo: 25.5624, 85.5803)',
      'Dedicated Road Radar and Authority triage dashboard tabs',
    ],
  },
  {
    id: 'aws-community',
    index: '04',
    title: 'AWS Community',
    tagline: 'AWS Student Builder Group · Amity Patna',
    description:
      'Official student-led builder community hub for Amity University Patna exploring cloud computing, AI, and hands-on workshops — supporting campus events with 130+ live attendees.',
    url: 'https://aws-community-taupe.vercel.app/',
    category: 'Events',
    featured: true,
    year: '2026',
    role: 'Community Organizer & Web Lead',
    metrics: ['130+ Event Attendees', 'Amity Patna Hub', 'Cloud & AI Tracks'],
    stack: ['AWS', 'React', 'Tailwind CSS', 'Vercel'],
    accentColor: '#F59E0B',
    surfaceBg: '#111422',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.49.23_a65ab4c7.png',
        label: 'AWS Student Builder Group Portal',
        urlLabel: 'aws-community-taupe.vercel.app',
      },
    ],
    highlights: [
      'Live event photo carousel showcasing real Amity University Patna workshops',
      'Integrated member directory, sponsor wall, and AWS Learning tracks',
      'Successfully drove registrations for 130+ student attendees on campus',
    ],
  },
  {
    id: 'krishak',
    index: '05',
    title: 'Krishak',
    tagline: 'Agriculture intelligence & flood-risk dashboard',
    description:
      'Bilingual farm intelligence and flood-risk solution tailored for Bihar farmers (Bihta / Patna paddy plot demo) with Crop Care AI, Khata/Khesra land mapping, Risk Shield, Disaster Map, and Mandi rate tracking.',
    url: 'https://krishak-one.vercel.app/',
    category: 'Health & Agri',
    featured: true,
    year: '2026',
    role: 'UI/UX & Frontend Architect',
    metrics: ['Bihar Paddy Demo', 'Hindi + English UI', 'Flood Risk Shield'],
    stack: ['React', 'Maps UI', 'AI Concepts', 'Tailwind CSS'],
    accentColor: '#16A34A',
    surfaceBg: '#0E1F14',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.48.53_545409cf.png',
        label: 'Krishak Farm Intelligence Dashboard',
        urlLabel: 'krishak-one.vercel.app',
      },
    ],
    highlights: [
      'Khata / Khesra plot boundary marking & live area calculation (2.40 ha)',
      'Digital Twin, Crop Care AI scanner, and daily rule-based farm action plan',
      'Regional language support (हिन्दी toggle) built for real field usability',
    ],
  },
  {
    id: 'spido-event',
    index: '06',
    title: 'Spido Event',
    tagline: 'Two days. Four experiences. Campus fest portal',
    description:
      'High-energy thematic campus fest website crafted for Amity University Patna uniting gaming tournaments, hackathons, and AI masterclasses with live schedules, partner spotlights, and leaderboards.',
    url: 'https://spido-event.vercel.app/',
    category: 'Events',
    year: '2026',
    role: 'Visual Direction & Web Developer',
    metrics: ['4 Event Tracks', 'Live Leaderboard', 'Gaming + Hackathon'],
    stack: ['React', 'Framer Motion', 'Tailwind CSS', 'Vercel'],
    accentColor: '#DC2626',
    surfaceBg: '#0A0A0C',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.48.41_fc443f44.png',
        label: 'Spido Event Hero & Tracks',
        urlLabel: 'spido-event.vercel.app',
      },
    ],
    highlights: [
      'Bold comic-cinema hero composition with custom web-inspired branding',
      'Dedicated Events, Schedule, Partners, and Leaderboard flows',
      'Instant mobile-friendly registration entry point',
    ],
  },
  {
    id: 'm2gi',
    index: '07',
    title: 'M2GI (Fireblaze AI School)',
    tagline: 'Career programs portal & interactive globe',
    description:
      'Modern web application and learning portal concept showcasing Fireblaze AI School programs across Data Science, Analytics, Full Stack Development, and Generative AI with warm editorial styling.',
    url: 'https://web-m2gi.vercel.app/',
    category: 'Education',
    year: '2026',
    role: 'Web Developer & Campus Ambassador',
    metrics: ['8 Career Programs', '3 Learning Centres', 'Globe Hero UI'],
    stack: ['React', 'Tailwind CSS', 'UI/UX', 'Vercel'],
    accentColor: '#EA580C',
    surfaceBg: '#1F140E',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.48.23_f3b639e4.png',
        label: 'Fireblaze AI School Portal',
        urlLabel: 'web-m2gi.vercel.app',
      },
    ],
    highlights: [
      'Editorial slide-counter layout (01 / 15) with interactive globe centerpiece',
      'Clear program discovery and instant lead contact actions',
      'Aligned with Abhishek’s Campus Ambassador role at FireBlaze AI School',
    ],
  },
  {
    id: 'try-eat',
    index: '08',
    title: 'TryEat (Town Hall 29)',
    tagline: 'City-view dining & multi-cuisine web app',
    description:
      'Crisp restaurant & ordering experience designed for Town Hall 29 in Kankarbagh, Patna — uniting 16 menu categories, 4.7 Swiggy Dineout highlight, table booking enquiries, and animated dish callouts.',
    url: 'https://try-eat.vercel.app/',
    category: 'Platforms',
    year: '2026',
    role: 'UI/UX Designer & Frontend Builder',
    metrics: ['16 Menu Categories', '4.7★ Dineout UI', 'Patna Local Brand'],
    stack: ['React', 'CSS Motion', 'Tailwind CSS', 'Vercel'],
    accentColor: '#16A34A',
    surfaceBg: '#0B1A10',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.49.10_b6026758.png',
        label: 'Town Hall 29 Dining Experience',
        urlLabel: 'try-eat.vercel.app',
      },
    ],
    highlights: [
      'Orbiting dish cards and instant menu search / cart navigation',
      'Tailored for local hospitality discovery in Kankarbagh, Patna',
      'High-conversion table booking & takeaway actions',
    ],
  },
  {
    id: 'workshop',
    index: '09',
    title: 'Workshop',
    tagline: 'Navigating the Future · Live Tech Quiz Arena',
    description:
      'Interactive technology quiz competition and workshop registration experience centered on AI advancements, HackerRank prep, and tech career mastery — 20 timed questions with live rankings.',
    url: 'https://workshop-theta-sable.vercel.app/',
    category: 'Events',
    year: '2026',
    role: 'Creator & Quiz Platform Developer',
    metrics: ['20 Timed Questions', '200 Max Points', 'Live Leaderboard'],
    stack: ['React', 'State Sync', 'Tailwind CSS', 'Vercel'],
    accentColor: '#F97316',
    surfaceBg: '#19100B',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2027-01-01_at_12.49.40_456d1057.png',
        label: 'Navigating the Future Quiz Hub',
        urlLabel: 'workshop-theta-sable.vercel.app',
      },
    ],
    highlights: [
      '10-second rapid-fire quiz format with admin controls and live scores',
      'Built for real campus workshop audiences and competitive engagement',
      'Clean bold typography with high-contrast action triggers',
    ],
  },
  {
    id: 'yaduvansham',
    index: '10',
    title: 'Yaduvansham Classes',
    tagline: 'Coaching & academic learning web platform',
    description:
      'Clean educational platform built for students and coaching batches — featuring structured course tracks, batch timings, student inquiry flows, and mobile-first accessibility for learners.',
    url: 'https://your-yaduvansham-classes.vercel.app/',
    category: 'Education',
    year: '2026',
    role: 'Full-Stack Web Developer',
    metrics: ['Course Tracks UI', 'Batch Schedule', 'Student Inquiry'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    accentColor: '#2563EB',
    surfaceBg: '#0E172A',
    screenshots: [],
    highlights: [
      'Streamlined subject & batch discovery designed for fast mobile access',
      'Clear call-to-action flows for counseling and demo class bookings',
      'Accessible typography tuned for students and parents',
    ],
  },
  {
    id: 'clipsetu',
    index: '11',
    title: 'ClipSetu',
    tagline: 'Fast clip & short-form media workflow tool',
    description:
      'Creator utility inspired by Abhishek’s 50M+ content views workflow — bridging raw clips, quick formatting, captions, and multi-platform export pipelines inside a streamlined browser workspace.',
    url: 'https://clipsetu-nine.vercel.app/',
    category: 'Platforms',
    year: '2026',
    role: 'Creator & Tool Builder',
    metrics: ['Creator Workflow', 'Short-Form Speed', '50M+ Views Insight'],
    stack: ['React', 'Media UI', 'Tailwind CSS', 'Vercel'],
    accentColor: '#7C3AED',
    surfaceBg: '#140F24',
    screenshots: [],
    highlights: [
      'Built directly from insights managing viral short-form video outreach',
      'Clean queue-based interface for clipping, labeling, and export prep',
      'Fast browser-first interactions with zero heavy software clutter',
    ],
  },
  {
    id: 'sentinelx',
    index: '12',
    title: 'SentinelX',
    tagline: 'Anti-theft safety concept from CV portfolio',
    description:
      'Personal & device anti-theft safety system concept focused on instant alert triggers, tamper awareness, and rapid location check-ins during emergencies.',
    url: 'https://github.com/abhishekjhax63',
    category: 'Concepts',
    year: '2026',
    role: 'Concept & Systems Designer',
    metrics: ['Anti-Theft Concept', 'CV Featured', 'Safety Alert Logic'],
    stack: ['C / C++', 'System Logic', 'UI Prototype'],
    accentColor: '#0F172A',
    surfaceBg: '#0B0E14',
    screenshots: [],
    highlights: [
      'Highlighted in Abhishek Kumar’s official CV portfolio of selected projects',
      'Designed around rapid unauthorized-movement alerts and owner recovery',
      'Lightweight architecture emphasizing battery efficiency and reliability',
    ],
  },
  {
    id: 'visioncount-ai',
    index: '13',
    title: 'VisionCount AI',
    tagline: 'Webcam-based real-time object counting concept',
    description:
      'Computer-vision counting utility utilizing webcam video feeds for instant crowd, inventory, and classroom headcount estimation without expensive dedicated hardware.',
    url: 'https://github.com/abhishekjhax63',
    category: 'Concepts',
    year: '2026',
    role: 'AI & Computer Vision Builder',
    metrics: ['Webcam Counting', 'CV Featured', 'Zero Extra Hardware'],
    stack: ['AI APIs', 'Computer Vision', 'JavaScript'],
    accentColor: '#0891B2',
    surfaceBg: '#091A20',
    screenshots: [],
    highlights: [
      'Real-time bounding-box counter architecture designed for browser webcams',
      'Practical classroom attendance & campus event crowd-check applications',
      'Featured alongside RoadNet AI inside Abhishek’s CV project showcase',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'amity',
    title: 'B.Tech CSE (Core)',
    org: 'Amity University, Patna',
    period: '2026 – 2030 · First Year / Sem I',
    location: 'Patna, Bihar',
    summary:
      'Pursuing Computer Science & Engineering (Core) while actively shipping live web applications, leading student communities, and winning hackathons from semester one.',
    details: [
      'Amity University, Patna — B.Tech CSE (Core), First Year / First Semester (2026–2030)',
      'Bihar Board Class XII (2025): 70.2%',
      'Bihar Board Class X: 85%',
    ],
    brandType: 'amity',
    badgeLabel: 'Amity University Patna',
    metricHighlight: '2026–2030',
  },
  {
    id: 'aws',
    title: 'Event Organiser',
    org: 'AWS Student Builder Group',
    period: '2026 · Campus Leadership',
    location: 'Amity University Patna',
    summary:
      'Led and organised a hands-on campus cloud & AI builder event at Amity University Patna, bringing together students to explore AWS services and build real projects.',
    details: [
      'Organised flagship campus event with 130+ live attendees',
      'Designed and shipped the community web portal (aws-community-taupe.vercel.app)',
      'Guided peers through cloud computing, AI APIs, and project deployment workflows',
    ],
    brandType: 'aws',
    badgeLabel: 'AWS Builder Group',
    metricHighlight: '130+ Attendees',
  },
  {
    id: 'ambassadors',
    title: 'Campus Ambassador',
    org: '5 Partner Tech Brands',
    period: '2026 · Growth & Outreach',
    location: 'Pan-India & Patna',
    summary:
      'Represented high-growth AI, edtech, and consumer startups across campus — turning online distribution and community trust into measurable registrations.',
    details: [
      'FireBlaze AI School — Campus Ambassador & M2GI portal showcase',
      'Buyhatke — Drove 67 verified team registrations through campus outreach',
      'SmartBridge, InfraOne & CampusCrew — Active student ecosystem ambassador',
    ],
    brandType: 'ambassador',
    badgeLabel: '5 Brand Roles',
    metricHighlight: '67 Team Regs',
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Creator Reach',
    org: 'National & Online Builds',
    period: '2025 – 2026 · Milestones',
    location: 'India',
    summary:
      'Combined rapid hackathon prototyping with massive organic distribution — turning student projects into live tools used by tens of thousands.',
    details: [
      '4× Hackathon Winner (noted as 3×–4× across resume and updated visual CV)',
      'Quad AI — Secured 8th rank with a 95% initial-round score',
      '50M+ online content views across short-form tech & creator channels',
      'Formshala (30K monthly clicks) & FormSetu (20,000+ traffic in Sept 2026)',
    ],
    brandType: 'hackathon',
    badgeLabel: '4× Winner',
    metricHighlight: '50M+ Views',
  },
  {
    id: 'certs',
    title: 'Certifications & Learning',
    org: 'Verified Foundations',
    period: '2024 – 2026 · Continuous Growth',
    location: 'Online & Patna',
    summary:
      'Complemented formal computer science with practical computer applications, accounting fundamentals, freelancing workflows, and industry-led web & AI workshops.',
    details: [
      'ADCA — Advanced Diploma in Computer Applications',
      'Tally course / qualification',
      'Freelancing certificate (listed as "SEBI-authorised freelancing certificate" on resume)',
      'Artificial Intelligence Agency — live seminar',
      'Three-day web development class conducted by a former Amazon employee',
    ],
    brandType: 'certifications',
    badgeLabel: '5 Credentials',
    metricHighlight: 'ADCA + AI',
  },
];

export const TOOLKIT_SKILLS: SkillTool[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    level: 'Core',
    usage: 'Systems fundamentals, memory & algorithmic problem-solving in B.Tech CSE.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg',
    fallbackSymbol: 'C',
    brandColor: '#A8B9CC',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Languages',
    level: 'Core',
    usage: 'Data structures, competitive logic, and fast hackathon algorithmic prototypes.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
    fallbackSymbol: 'C++',
    brandColor: '#00599C',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    level: 'Foundations',
    usage: 'Object-oriented programming foundations highlighted on formal resume.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
    fallbackSymbol: 'Jv',
    brandColor: '#ED8B00',
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'Languages',
    level: 'Daily Driver',
    usage: 'Powers interactive client-side tools inside Formshala, Workshop & ClipSetu.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    fallbackSymbol: 'JS',
    brandColor: '#F7DF1E',
  },
  {
    id: 'ts',
    name: 'TypeScript',
    category: 'Languages',
    level: 'Shipping',
    usage: 'Type-safe component architectures for multi-screen apps like MedPal & Krishak.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
    fallbackSymbol: 'TS',
    brandColor: '#3178C6',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    level: 'Daily Driver',
    usage: 'Semantic markup, SEO structure, and accessible form tooling across 11 live sites.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    fallbackSymbol: 'H5',
    brandColor: '#E34F26',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    level: 'Daily Driver',
    usage: 'Responsive editorial grids, motion polish, and pixel-clean layout precision.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    fallbackSymbol: 'C3',
    brandColor: '#1572B6',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    level: 'Primary',
    usage: 'Core UI engine across Formshala, RoadNet AI, AWS Community, Spido & Krishak.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    fallbackSymbol: 'Re',
    brandColor: '#61DAFB',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Primary',
    usage: 'Rapid design systems and consistent spacing for fast hackathon shipping.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    fallbackSymbol: 'Tw',
    brandColor: '#06B6D4',
  },
  {
    id: 'aws',
    name: 'AWS Cloud',
    category: 'Cloud & AI',
    level: 'Community Lead',
    usage: 'Cloud computing fundamentals and Student Builder Group workshops (130+ attendees).',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
    fallbackSymbol: 'AWS',
    brandColor: '#FF9900',
  },
  {
    id: 'python',
    name: 'Python & AI',
    category: 'Cloud & AI',
    level: 'Prototyping',
    usage: 'Vision & AI API concepts behind RoadNet AI and VisionCount AI prototypes.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    fallbackSymbol: 'Py',
    brandColor: '#3776AB',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools & Craft',
    level: 'Daily Driver',
    usage: 'Branching, hackathon team collaboration, and rapid release iteration.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    fallbackSymbol: 'Git',
    brandColor: '#F05032',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools & Craft',
    level: 'Daily Driver',
    usage: 'Source hosting at github.com/abhishekjhax63 powering CI/CD previews.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
    fallbackSymbol: 'GH',
    brandColor: '#181717',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Cloud & AI',
    level: 'Deploy',
    usage: 'Zero-downtime deployment host for all 11 live production portfolio web apps.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg',
    fallbackSymbol: '▲',
    brandColor: '#000000',
  },
  {
    id: 'figma',
    name: 'Figma & UI/UX',
    category: 'Tools & Craft',
    level: 'Craft',
    usage: 'Wireframing, visual hierarchy, prototype design, and editorial spacing.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
    fallbackSymbol: 'Fg',
    brandColor: '#F24E1E',
  },
  {
    id: 'video',
    name: 'Video & Growth',
    category: 'Tools & Craft',
    level: '50M+ Views',
    usage: 'Short-form video editing and digital storytelling driving 50M+ content views.',
    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg',
    fallbackSymbol: 'Vid',
    brandColor: '#9999FF',
  },
];

export const COMMUNITY_PINS: CommunityPin[] = [
  {
    id: 'amity-aws',
    city: 'Patna · Amity University',
    label: 'AWS Student Builder Group',
    metric: '130+ Attendees',
    detail: 'Flagship campus cloud & AI workshop hosted at Amity University Patna.',
    quote: 'Hands-on cloud learning brought 130+ students into one room to build together.',
    attribution: 'Amity University Patna · AWS Community',
    x: 695,
    y: 238,
    image: '/assets/aistudio/Screenshot_2027-01-01_at_12.49.23_a65ab4c7.png',
    accent: '#F59E0B',
    cardOffset: { x: 10, y: -120 },
  },
  {
    id: 'formshala-india',
    city: 'Pan-India Web Traffic',
    label: 'Formshala & FormSetu',
    metric: '30K+ Monthly Clicks',
    detail: '64 browser-based student & document tools plus 20,000+ FormSetu traffic in Sept 2026.',
    quote: 'Organic utility tools built for speed scaled past 30,000 monthly website clicks.',
    attribution: 'formshala.in · Live Utility Suite',
    x: 660,
    y: 266,
    image: '/assets/aistudio/Screenshot_2027-01-01_at_12.47.37_a8d2e4c5.png',
    accent: '#E11D48',
    cardOffset: { x: -240, y: -90 },
  },
  {
    id: 'buyhatke',
    city: 'Delhi NCR · Campus Network',
    label: 'Buyhatke & Ambassadors',
    metric: '67 Team Regs',
    detail: 'Campus ambassador across FireBlaze AI School, SmartBridge, Buyhatke, InfraOne & CampusCrew.',
    quote: 'Consistent student outreach converted 67 competitive team registrations.',
    attribution: 'Buyhatke Campus Drive · 5 Brands',
    x: 635,
    y: 202,
    image: '/assets/aistudio/Screenshot_2027-01-01_at_12.48.23_f3b639e4.png',
    accent: '#EA580C',
    cardOffset: { x: -240, y: -175 },
  },
  {
    id: 'quad-ai',
    city: 'Bengaluru · Hackathons',
    label: '4× Hackathon Winner',
    metric: 'Quad AI 8th Rank',
    detail: 'Scored 95% in the initial round of Quad AI and won 4× hackathons shipping fast prototypes.',
    quote: 'From RoadNet AI to MedPal, prototypes built in 24–48 hours stood out in finals.',
    attribution: 'Quad AI · 95% Initial Score',
    x: 676,
    y: 300,
    image: '/assets/aistudio/Screenshot_2027-01-01_at_12.50.37_5d125fd3.png',
    accent: '#0B0B0C',
    cardOffset: { x: 24, y: 20 },
  },
  {
    id: 'creator-reach',
    city: 'Global Short-Form Audience',
    label: 'Digital Creator Reach',
    metric: '50M+ Views',
    detail: 'Independent short-form creator driving massive audience reach across tech, AI & student life.',
    quote: 'Distribution paired with shipping turns small weekend builds into viral launches.',
    attribution: 'Short-Form Video & Outreach',
    x: 525,
    y: 195,
    accent: '#2563EB',
    cardOffset: { x: -165, y: 38 },
  },
  {
    id: 'global-deploy',
    city: 'San Francisco · Cloud Edge',
    label: 'Vercel Edge Deployments',
    metric: '11 Live URLs',
    detail: 'Every portfolio product runs live on global edge CDN with GitHub-linked previews.',
    quote: 'Zero handoffs from idea and Figma sketch to live, shareable production URLs.',
    attribution: 'github.com/abhishekjhax63',
    x: 200,
    y: 175,
    accent: '#181717',
    cardOffset: { x: -20, y: 40 },
  },
];
