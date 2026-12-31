// Centralized portfolio data for easy customization.
// To use your own PDF resume, place it in public/ and update resumeUrl below.

export const personalInfo = {
  firstName: 'Prajkta',
  middleName: 'Rajesh',
  lastName: 'Humane',
  fullName: 'Prajkta Rajesh Humane',
  initials: 'PH',
  brand: 'prajkta.dev',
  role: 'Aspiring Software Developer',
  roles: [
    'Aspiring Software Developer',
    'Frontend Web Developer',
    '3rd Year B.Tech CSE Student',
    'Problem Solver & C++ Coder',
  ],
  educationShort: '3rd Year B.Tech CSE Student',
  educationFull: 'B.Tech in Computer Science & Engineering',
  yearLabel: '3rd Year Undergraduate',
  location: 'India',
  availability: 'Open to Internships & Collaborations',
  heroSummary:
    'I build clean, responsive web applications with React and JavaScript while strengthening my computer science foundations in C and C++. Focused on thoughtful UI, smooth interactions, and writing reliable code.',
  aboutParagraphs: [
    "I'm Prajkta Rajesh Humane, a 3rd year B.Tech Computer Science Engineering student driven by curiosity for how software works under the hood and how interfaces feel to the people using them.",
    'My learning path bridges two complementary worlds: core programming fundamentals in C and C++—sharpening logic, memory awareness, and problem-solving—and modern frontend development with HTML, CSS, JavaScript, and React.',
    'Right now, I am focused on building practical, well-structured projects like interactive web utilities and API-powered dashboards, while continuously preparing for software engineering internships and real-world team collaborations.',
  ],
  email: 'prajkta373@gmail.com',
  resumeUrl: '/Prajkta_Rajesh_Humane_Resume.html', // Replace with '/your-resume.pdf' once uploaded to public/
  socials: {
    github: 'https://github.com/prajkta373-web',
    linkedin: 'https://www.linkedin.com/in/prajkta-humane-082a70363',
    twitter: '', // Optional: Add your X/Twitter URL here
  },
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const aboutHighlights = [
  {
    id: 'education',
    label: 'Education',
    title: 'B.Tech in CSE',
    detail: '3rd Year Undergraduate',
    accent: 'purple',
  },
  {
    id: 'goal',
    label: 'Career Goal',
    title: 'Software Developer',
    detail: 'Full-stack & UI engineering',
    accent: 'blue',
  },
  {
    id: 'stack',
    label: 'Core Technologies',
    title: '6 Languages & Tools',
    detail: 'C, C++, HTML, CSS, JS, React',
    accent: 'indigo',
  },
  {
    id: 'projects',
    label: 'Featured Work',
    title: '2 Live Concepts',
    detail: 'Calculator & Weather Apps',
    accent: 'cyan',
  },
];

export const journeyMilestones = [
  {
    phase: 'Phase 01',
    title: 'Programming Foundations',
    description:
      'Built strong algorithmic thinking, control flow, pointers, and object-oriented programming habits through C and C++.',
    tags: ['C', 'C++', 'OOP'],
  },
  {
    phase: 'Phase 02',
    title: 'Web Fundamentals',
    description:
      'Crafted semantic layouts, responsive CSS systems, Flexbox/Grid architectures, and interactive DOM logic using vanilla JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    phase: 'Phase 03',
    title: 'Modern Frontend with React',
    description:
      'Transitioned into component-driven UI engineering—managing state, reusable components, animations, and API data flows.',
    tags: ['React', 'UI Design', 'State'],
  },
  {
    phase: 'Next',
    title: 'Software Developer Role',
    description:
      'Advancing toward production-grade engineering, deeper DSA proficiency, backend basics, and contributing to impactful software teams.',
    tags: ['Internships', 'DSA', 'Growth'],
  },
];

export const skillCategories = ['All', 'Languages', 'Frontend'];

export const skills = [
  {
    name: 'C',
    category: 'Languages',
    tag: 'Systems Core',
    level: 82,
    tier: 'Strong',
    color: '#60a5fa',
    description:
      'Structured programming, pointers, memory fundamentals, recursion, and clean algorithmic logic.',
  },
  {
    name: 'C++',
    category: 'Languages',
    tag: 'OOP & DSA',
    level: 85,
    tier: 'Strong',
    color: '#818cf8',
    description:
      'Object-oriented design, STL containers, problem solving, and foundational data structures & algorithms.',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    tag: 'Semantic Markup',
    level: 92,
    tier: 'Core',
    color: '#c084fc',
    description:
      'Accessible, semantic document structures, clean forms, SEO-ready layouts, and well-organized markup.',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    tag: 'Styling & Layout',
    level: 88,
    tier: 'Core',
    color: '#38bdf8',
    description:
      'Responsive Flexbox and Grid systems, custom properties, fluid typography, animations, and modern dark UI.',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    tag: 'Interactive Logic',
    level: 84,
    tier: 'Strong',
    color: '#a78bfa',
    description:
      'ES6+ syntax, DOM manipulation, event handling, asynchronous fetch/APIs, and clean modular functions.',
  },
  {
    name: 'React',
    category: 'Frontend',
    tag: 'UI Framework',
    level: 78,
    tier: 'Building',
    color: '#22d3ee',
    description:
      'Reusable components, hooks, props & state management, conditional rendering, and smooth UI transitions.',
  },
];

export const foundations = [
  'Problem Solving',
  'Data Structures',
  'Object-Oriented Design',
  'Responsive Layouts',
  'API Integration',
  'Clean Component Architecture',
];

export const projects = [
  {
    id: 'calculator',
    index: '01',
    type: 'Web Utility · Interactive',
    title: 'Calculator Application',
    tagline: 'Precision arithmetic wrapped in a tactile, responsive interface.',
    description:
      'A sleek, fast, and responsive calculator web application designed for everyday calculations. Engineered with clean expression handling, real-time display updates, keyboard input support, and smooth button feedback across desktop and mobile screens.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    githubUrl: 'https://github.com/prajkta373-web?tab=repositories', // Update with exact repo URL when pushed
    previewType: 'calculator',
    highlights: [
      'Instant basic & chained arithmetic operations with decimal precision',
      'Full clear (AC), backspace delete, and percentage calculations',
      'Keyboard-friendly input mapping with crisp tactile button states',
      'Graceful division-by-zero & invalid expression error handling',
    ],
    learnings:
      'Strengthened state synchronization, input edge-case validation, CSS Grid layout symmetry, and building responsive touch targets.',
    role: 'Solo Developer — UI & Logic',
    status: 'Completed',
  },
  {
    id: 'weather',
    index: '02',
    type: 'API Dashboard · Frontend',
    title: 'Weather Application',
    tagline: 'Live atmospheric insights delivered through a calm, modern UI.',
    description:
      'A dynamic weather application that lets users search any city worldwide to view current conditions, temperature, humidity, and wind speed. Features clean asynchronous data fetching, loading states, and thoughtful visual hierarchy for effortless readability.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
    githubUrl: 'https://github.com/prajkta373-web?tab=repositories', // Update with exact repo URL when pushed
    previewType: 'weather',
    highlights: [
      'City-based search with instant temperature and weather condition readout',
      'Displays humidity, wind speed, and feels-like atmospheric metrics',
      'Dynamic visual mood & iconography matching live weather states',
      'Thoughtful loading indicators and invalid-city error feedback',
    ],
    learnings:
      'Deepened practical skills in async/await API requests, JSON response parsing, error boundaries, and presenting live data cleanly.',
    role: 'Solo Developer — API & Interface',
    status: 'Completed',
  },
];
