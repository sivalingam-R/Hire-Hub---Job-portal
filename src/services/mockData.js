// Mock Database initialized in localStorage
const INITIAL_USERS = [
  {
    id: 'user_1',
    name: 'Jane Doe',
    email: 'candidate@hirehub.com',
    password: 'password123',
    role: 'candidate',
    title: 'Senior Frontend Developer',
    location: 'San Francisco, CA',
    bio: 'Passionate frontend developer with 5+ years of experience building responsive, beautiful web applications with React and Tailwind CSS.',
    skills: ['React', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'Redux', 'Next.js'],
    resume: 'jane_doe_resume.pdf',
    experience: '5 Years',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
  },
  {
    id: 'user_2',
    name: 'Acme Corp',
    email: 'employer@hirehub.com',
    password: 'password123',
    role: 'employer',
    title: 'HR Manager',
    companyName: 'Acme Corp',
    location: 'New York, NY',
    bio: 'Leading global software enterprise shaping the future of SaaS platforms.',
    website: 'https://acme.example.com',
    avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150'
  }
];

const INITIAL_JOBS = [
  {
    id: 'job_1',
    title: 'Senior React Engineer',
    company: 'Acme Corp',
    logoBg: 'bg-indigo-600',
    location: 'San Francisco, CA',
    type: 'Full-time',
    category: 'Development',
    salary: '$130k - $160k',
    experience: 'Senior (5+ yrs)',
    description: 'We are looking for a Senior React Engineer to join our core product team. You will be responsible for building premium user experiences, driving codebase architecture, and collaborating closely with UI/UX designers.',
    requirements: [
      '5+ years of production experience with modern React (Hooks, Context).',
      'Strong expertise in CSS frameworks like Tailwind CSS.',
      'Experience with TypeScript and state management tools (Redux Toolkit, Zustand).',
      'Track record of building highly accessible and performant web apps.'
    ],
    benefits: [
      'Competitive salary + equity options.',
      'Flexible remote/hybrid work structure.',
      'Comprehensive health, dental, and vision insurance.',
      '401(k) matching and annual learning stipend.'
    ],
    postedAt: '2 days ago',
    applicantsCount: 12,
    employerId: 'user_2'
  },
  {
    id: 'job_2',
    title: 'UX/UI Designer',
    company: 'PixelPerfect',
    logoBg: 'bg-rose-500',
    location: 'Remote (US)',
    type: 'Full-time',
    category: 'Design',
    salary: '$110k - $130k',
    experience: 'Mid-Senior (3+ yrs)',
    description: 'PixelPerfect is looking for a UI/UX Designer to craft beautiful, user-centric interfaces for our new mobile and web applications. You will create wireframes, mockups, design systems, and work alongside developer teams.',
    requirements: [
      '3+ years of experience as a UI/UX Designer or Product Designer.',
      'Strong portfolio demonstrating interactive and visual design excellence.',
      'Expertise in Figma, component design systems, and auto-layouts.',
      'Basic understanding of HTML/CSS to coordinate smoothly with front-end engineers.'
    ],
    benefits: [
      '100% remote workspace allowance.',
      'Unlimited Paid Time Off (PTO).',
      'Latest MacBook Pro and 4K monitor.',
      'Quarterly team retreats.'
    ],
    postedAt: '1 day ago',
    applicantsCount: 8,
    employerId: 'user_3'
  },
  {
    id: 'job_3',
    title: 'Full Stack Engineer (Node/React)',
    company: 'CloudFlow',
    logoBg: 'bg-emerald-500',
    location: 'New York, NY',
    type: 'Hybrid',
    category: 'Development',
    salary: '$140k - $180k',
    experience: 'Senior (4+ yrs)',
    description: 'Join CloudFlow to build modern SaaS collaboration boards. You will work on both React frontends and Node.js microservices, optimizing database schemas and crafting real-time sync systems.',
    requirements: [
      '4+ years developer experience in JavaScript/TypeScript.',
      'In-depth knowledge of React, Node.js, and Express.',
      'Experience with PostgreSQL, MongoDB, and Redis caching.',
      'Familiarity with WebSockets or socket.io for real-time applications.'
    ],
    benefits: [
      'Stunning office in Manhattan with catered lunch.',
      'Health/Wellness gym memberships.',
      'Paid parental leave.',
      'Conference and travel expenses covered.'
    ],
    postedAt: '4 days ago',
    applicantsCount: 22,
    employerId: 'user_4'
  },
  {
    id: 'job_4',
    title: 'Technical Product Manager',
    company: 'StripeLine',
    logoBg: 'bg-amber-500',
    location: 'San Francisco, CA',
    type: 'Full-time',
    category: 'Management',
    salary: '$150k - $190k',
    experience: 'Lead (6+ yrs)',
    description: 'We are seeking a Technical Product Manager to oversee API integration and developer tools pipelines. You will lead cross-functional squads to define product roadmaps and ship API SDKs.',
    requirements: [
      '6+ years of Product Management experience in a software company.',
      'Solid technical background (ex-engineer or CS degree equivalent).',
      'Strong data analytical skills and SQL competency.',
      'Exceptional communication and stakeholder management.'
    ],
    benefits: [
      'Comprehensive dental, vision, and mental health programs.',
      'Competitive stock options package.',
      'Annual travel stipend ($2,000).',
      'Flexible spending accounts.'
    ],
    postedAt: '1 week ago',
    applicantsCount: 15,
    employerId: 'user_5'
  },
  {
    id: 'job_5',
    title: 'Junior Frontend Developer',
    company: 'Acme Corp',
    logoBg: 'bg-indigo-600',
    location: 'Remote (US)',
    type: 'Contract',
    category: 'Development',
    salary: '$60k - $80k',
    experience: 'Junior (1-2 yrs)',
    description: 'Acme Corp is hiring a Junior Frontend Developer to support our marketing landing pages and web properties. This is a great role to master Tailwind, responsive styling, and UI animations under veteran guidance.',
    requirements: [
      '1+ years of experience with React and Tailwind CSS.',
      'Detail-oriented styling ability (matching Figma designs perfectly).',
      'Familiarity with Git/GitHub version control workflows.',
      'Hungry to learn, accept feedback, and grow.'
    ],
    benefits: [
      'Hourly rate with potential to convert to full-time.',
      'Mentorship program with senior staff.',
      'Hardware package provided.',
      'Paid holidays.'
    ],
    postedAt: '3 days ago',
    applicantsCount: 45,
    employerId: 'user_2'
  }
];

const INITIAL_APPLICATIONS = [
  {
    id: 'app_1',
    jobId: 'job_1',
    candidateId: 'user_1',
    status: 'Interviewing',
    appliedAt: '2026-06-05T10:00:00.000Z',
    notes: 'Looking forward to the technical discussion next Tuesday!'
  },
  {
    id: 'app_2',
    jobId: 'job_3',
    candidateId: 'user_1',
    status: 'Pending',
    appliedAt: '2026-06-06T14:30:00.000Z',
    notes: 'Submitted resume and portfolio links.'
  }
];

// Database utility helpers
export const initializeDB = () => {
  if (!localStorage.getItem('hirehub_users')) {
    localStorage.setItem('hirehub_users', JSON.stringify(INITIAL_USERS));
  }
  if (!localStorage.getItem('hirehub_jobs')) {
    localStorage.setItem('hirehub_jobs', JSON.stringify(INITIAL_JOBS));
  }
  if (!localStorage.getItem('hirehub_applications')) {
    localStorage.setItem('hirehub_applications', JSON.stringify(INITIAL_APPLICATIONS));
  }
};

export const getDB = (key) => {
  initializeDB();
  return JSON.parse(localStorage.getItem(`hirehub_${key}`));
};

export const saveDB = (key, data) => {
  localStorage.setItem(`hirehub_${key}`, JSON.stringify(data));
};
