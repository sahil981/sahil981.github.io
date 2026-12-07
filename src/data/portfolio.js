export const profile = {
  name: 'Sahil Deep Mehra',
  role: 'Sr. Software Engineer at Autodesk · NIT Hamirpur',
  avatar: '/images/profile.jpg',
  email: 'sahildeepmehra@gmail.com',
  bio: "Experienced Software Engineer with a background across enterprise software and e-learning platforms. Skilled in JavaScript, React, Redux, Angular, RxJS, CodeIgniter, and algorithm analysis. Computer Science graduate from NIT Hamirpur — outside of work, I enjoy the gym, table tennis, and reading.",
  socials: {
    github: 'https://github.com/sahil981',
    linkedin: 'https://www.linkedin.com/in/sahil-deep-mehra-776835100/',
    twitter: 'https://twitter.com/sahildeepmehra1',
    quora: 'https://www.quora.com/profile/Sahil-Deep-Mehra',
  },
};

export const experiences = [
  {
    company: 'Autodesk',
    url: 'https://www.autodesk.com/',
    role: 'Software Development Engineer 3',
    period: 'Jun 2025 — Present',
    location: 'Bengaluru · Hybrid',
    description:
      'Building and scaling modern web applications and front-end architecture in a senior engineering capacity.',
    tags: ['React.js', 'Redux', 'JavaScript'],
  },
  {
    company: 'Talentica Software',
    role: 'Talentica Software',
    period: 'Nov 2020 — May 2025',
    location: 'Pune · Remote',
    subroles: [
      { title: 'Senior Software Engineer', dates: 'Nov 2021 — May 2025' },
      { title: 'Software Engineer', dates: 'Nov 2020 — Oct 2021' },
    ],
    description:
      'Designed and delivered production web applications across 4.5+ years, progressing from Software Engineer to Senior Software Engineer.',
    tags: ['JavaScript', 'React.js', 'Angular', 'RxJS'],
  },
  {
    company: 'Chapter Vitamins',
    url: 'https://chaptervitamins.com/',
    role: 'Software Engineer',
    period: 'Jun 2018 — Oct 2020',
    location: 'Gurgaon, India',
    bullets: [
      'Delivered the front-end application for an e-learning LMS integrated with RESTful APIs, plus a hybrid mobile app using Ionic Cordova & Angular.',
      'Built back-end RESTful APIs, reporting modules, and analytics dashboards using Highcharts.js.',
    ],
    tags: ['Angular', 'AngularJS', 'CodeIgniter (PHP)', 'MySQL', 'MongoDB', 'Ionic Cordova'],
  },
  {
    company: 'Biztime IT Solutions Pvt. Ltd',
    role: 'Summer Intern',
    period: 'May 2017 — Jul 2017',
    location: 'Bengaluru, India',
    description:
      'Completed summer engineering internship working on web development fundamentals and software delivery.',
    tags: [],
  },
];

export const projects = [
  {
    title: 'Jumpstart Fest',
    liveUrl: 'https://app.jumpstartfest.com/',
    description:
      "Web application for the German Book Office New Delhi — India's annual congress of children's content creators. Built the complete front-end with payment-gated course access for PDFs and video content.",
    tags: ['AngularJS', 'JavaScript', 'Bootstrap'],
  },
  {
    title: 'Heroes of Cricket',
    liveUrl: 'https://heroesofcricket.com/',
    description:
      'Hybrid cricket companion app featuring player-specific feeds, detailed statistics, live scores, league schedules, and past match results.',
    tags: ['Angular', 'TypeScript', 'Cordova'],
  },
  {
    title: 'Flickr Photos Search',
    githubUrl: 'https://github.com/sahil981/flickr-search',
    description:
      'Angular photo search application powered by the Flickr API, persisting recent search queries via cookies for quick repeat lookups.',
    tags: ['Angular', 'Flickr API', 'Bootstrap'],
  },
  {
    title: 'Quotes App',
    githubUrl: 'https://github.com/sahil981/quotes-app',
    description:
      'Node.js scraper and API that collects curated quotes from Goodreads and persists them in a local MongoDB database.',
    tags: ['Node.js', 'Express', 'MongoDB'],
  },
];

export const skillGroups = [
  {
    title: 'Frontend & Mobile',
    items: ['JavaScript', 'React.js', 'Redux', 'Angular', 'RxJS', 'TypeScript', 'Ionic Cordova', 'HTML / CSS'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'CodeIgniter (PHP)', 'REST APIs', 'SQL / MySQL', 'MongoDB'],
  },
  {
    title: 'Core & Tooling',
    items: ['C++ (STL)', 'Data Structures', 'Algorithm Analysis', 'Git', 'AWS Concepts'],
  },
];

export const education = {
  school: 'National Institute of Technology, Hamirpur',
  degree: 'B.Tech, Computer Science & Engineering',
  meta: '2014 — 2018 · CGPI 7.56',
};

export const certifications = [
  { name: 'AWS Concepts', issuer: 'Udemy · 2020' },
  { name: 'RxJS 6 In Practice', issuer: 'Udemy · 2020' },
  { name: 'JavaScript: Understanding the Weird Parts', issuer: 'Udemy · 2020' },
];

export const articles = [
  {
    title: 'Hoisting in JavaScript',
    excerpt: "A practical look at one of JavaScript's most misunderstood execution concepts.",
    url: 'https://medium.com/@sahildeepmehra/hoisting-in-javascript-19270db3dcad',
  },
  {
    title: 'Closures in JavaScript',
    excerpt: 'How closures bundle data and behavior together as a lightweight form of encapsulation.',
    url: 'https://medium.com/@sahildeepmehra/closures-in-javascript-b00873a840a6',
  },
];
