// All site content lives here. Edit this file to update the portfolio;
// the layout and sections read from these exports.

export const profile = {
  name: 'A S M Mahmudul Hasan',
  shortName: 'Mahmudul Hasan',
  role: 'Software Engineer',
  headline:
    'I build websites, business apps and automated phone systems that help companies serve their customers.',
  location: 'Dhaka, Bangladesh',
  email: 'devmahmud.cse@gmail.com',
  github: 'https://github.com/mhasan-cmt',
  linkedin: 'https://www.linkedin.com/in/mhasancmt',
  resume: '/Resume.pdf',
  bio: [
    'I am a software engineer with 4+ years of experience building the tools that US-based companies use every day.',
    'At VoiceCradle I build phone systems that answer callers, understand what they need and solve simple requests on their own. I also set up Odoo, an all-in-one business management system, and move companies\u2019 records into it from their old software.',
    'I care about software that is fast, dependable and easy to improve later. I am also certified by Amazon to design systems on its cloud platform.',
  ],
};

export const stats = [
  { value: '4+', label: 'Years building' },
  { value: '2×', label: 'AWS certified' },
  { value: '35+', label: 'Projects shipped' },
];

// Stickers scattered across the hero panel. Plain words for non-technical visitors.
export const stickers = [
  'Websites', 'Business apps', 'Phone assistants', 'Chatbots', 'Online shops', 'Automation',
  'Cloud hosting', 'Dashboards', 'Accounting setup', 'Data moves', 'Mobile apps', 'Odoo',
];

export const skills = [
  {
    title: 'Websites & web apps',
    summary: 'Sites and online tools where your customers can browse, sign up, buy or book.',
    items: ['Java (8+)', 'JavaScript', 'TypeScript', 'Spring Boot', 'Spring MVC', 'REST APIs', 'Microservices', 'WebSocket'],
  },
  {
    title: 'Phone & chat assistants',
    summary: 'Systems that answer calls and messages, handle common questions and pass the rest to your team.',
    items: ['Amazon Connect', 'Amazon Lex', 'Telnyx', 'IVR flows', 'LLM integration', 'OpenAI API', 'n8n'],
  },
  {
    title: 'Business management',
    summary: 'One place for accounting, sales, customers and online selling, set up to fit how you work.',
    items: ['Odoo 19', 'Python', 'QuickBooks & Tally Prime migration'],
  },
  {
    title: 'Cloud hosting',
    summary: 'Putting your software online and keeping it running, with updates released safely.',
    items: ['AWS Lambda', 'EC2', 'S3', 'IAM', 'Elastic Beanstalk', 'Docker', 'Nginx', 'Linux', 'GitLab CI/CD'],
  },
  {
    title: 'Data & reports',
    summary: 'Storing your information, searching it quickly and turning it into clear dashboards.',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'DynamoDB', 'Redis', 'Flyway', 'OpenSearch', 'Kibana'],
  },
  {
    title: 'Security & quality',
    summary: 'Safe sign-ins and tested software, so problems are caught before your users see them.',
    items: ['Spring Security', 'JWT', 'JUnit', 'Mockito', 'Spring Data JPA', 'Hibernate', 'Maven', 'Git', 'Quartz'],
  },
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'VoiceCradle, LLC',
    place: 'Remote · California, US',
    period: 'Feb 2023 — Present',
    points: [
      'Build automated phone menus and chat assistants that let callers solve problems without waiting for a person.',
      'Automate behind-the-scenes work such as sending each call to the right team and finding the caller\u2019s records.',
      'Designed live dashboards that show supervisors who is waiting, who is free and how calls end.',
      'Build the secure, tested services that connect these systems, and release updates reliably.',
      'Mentor newer developers, check their work and show company leaders what new AI features can do.',
    ],
  },
  {
    role: 'ERP Software Consultant (Contract)',
    company: 'eBusiness Solutions, Inc.',
    place: 'Remote · Ohio, US',
    period: 'Jan 2026 — Present',
    points: [
      'Set up Odoo for accounting, customer tracking, sales and online selling, and add features each business needs.',
      'Move accounting records from QuickBooks and Tally Prime into Odoo, keeping accounts matched correctly.',
    ],
  },
  {
    role: 'Junior Software Developer',
    company: 'USAHomeBid',
    place: 'Remote · Nevada, US',
    period: 'Jun 2022 — Feb 2023',
    points: [
      'Built the engine behind a property website and made its pages load much faster.',
      'Added detailed property search and connected the site to the company\u2019s customer tracking and other services.',
      'Strengthened sign-in security, automated PDF reports and activity records, and led the release of updates.',
    ],
  },
  {
    role: 'Web Developer (Intern)',
    company: 'Skill Based IT — SBIT',
    place: 'Feni, Bangladesh',
    period: 'Dec 2021 — Mar 2022',
    points: ['Built a website for adding, viewing and editing records during industrial training.'],
  },
  {
    role: 'Android Developer (Part-time)',
    company: 'Universal Technology Corporation',
    place: 'Feni, Bangladesh',
    period: 'Sep 2021 — Dec 2021',
    points: ['Built an Android app for selling eBooks, with user accounts, test payments and stock management.'],
  },
];

export const projects = [
  {
    name: 'Charabodol (চারাবদল)',
    tagline: 'Plant swap marketplace',
    description:
      'A Bangla and English marketplace where plant owners in Dhaka swap, give away or sell plants, and chat with each other instantly.',
    stack: ['Java 21', 'Spring Boot 4', 'Next.js', 'PostgreSQL', 'Redis', 'MinIO', 'Docker', 'GitLab CI'],
    links: [{ label: 'Live', href: 'https://charabodol.connektifyglobal.com' }],
    featured: true,
  },
  {
    name: 'USAHomeBids',
    tagline: 'Real-estate bidding platform',
    description:
      'A US website where buyers find properties and place bids in timed rounds, with automatic alerts and two-step sign-in.',
    stack: ['Spring Boot', 'Spring Security', 'MySQL', 'OpenSearch', 'Quartz', 'AWS'],
    links: [{ label: 'Live', href: 'https://usahomebids.com' }],
    featured: true,
  },
  {
    name: 'Fitrack',
    tagline: 'Personal finance tracker',
    description:
      'An Android app for tracking income, spending and budgets, with charts and a forecast of future spending.',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Flyway', 'Android', 'Docker'],
    links: [
      { label: 'Backend', href: 'https://github.com/mhasan-cmt/finance_tracker_backend' },
      { label: 'Android', href: 'https://github.com/mhasan-cmt/fitrack-mobile-app' },
    ],
    featured: true,
  },
  {
    name: 'Eco Smart Home',
    tagline: 'Solar-powered IoT automation',
    description:
      'Led a solar-assisted smart home system that detects gas and movement, runs the water pump and can be checked from a phone.',
    stack: ['ESP8266', 'C++', 'Arduino', 'Blynk IoT'],
    links: [],
    featured: false,
  },
  {
    name: 'URL Shortener',
    tagline: 'Bit.ly-style REST service',
    description: 'Turns long web addresses into short ones and counts the clicks.',
    stack: ['Spring Boot', 'Spring Data JPA', 'PostgreSQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/url-shortener' }],
    featured: false,
  },
  {
    name: 'Spring Boot MFA Demo',
    tagline: 'Multi-factor authentication',
    description: 'A working example of extra sign-in security that asks for a second proof of identity.',
    stack: ['Spring Boot', 'Spring Security'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/spring-boot-mfa-demo' }],
    featured: false,
  },
  {
    name: 'WebSocket Chat',
    tagline: 'Real-time messaging',
    description: 'A chat app where messages appear instantly.',
    stack: ['Spring Boot', 'WebSocket', 'JavaScript'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/chat-app-websocket-springboot' }],
    featured: false,
  },
  {
    name: 'OLK Stack',
    tagline: 'Observability demo',
    description: 'A demo that collects system activity records and shows them as searchable charts.',
    stack: ['OpenSearch', 'Logstash', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/OLK-Stack' }],
    featured: false,
  },
  {
    name: 'Website Time Tracker',
    tagline: 'Chrome extension',
    description: 'A small browser add-on that shows how long you spend on each website.',
    stack: ['JavaScript', 'Chrome Extension APIs'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/website-time-tracker' }],
    featured: false,
  },
];

export const certifications = [
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', year: '2026', code: 'AWS', meaning: 'Designing reliable, cost-aware systems on Amazon\u2019s cloud.' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2026', code: 'AWS', meaning: 'Core knowledge of Amazon\u2019s cloud services.' },
  { name: 'Odoo 19 Certified Functional', issuer: 'Odoo', year: '2026', code: 'ERP', meaning: 'Setting up Odoo business management software.' },
  { name: 'Amazon Connect Specialist', issuer: 'Amazon Web Services', year: '2023', code: 'CALL', meaning: 'Building customer phone support on Amazon Connect.' },
  { name: 'Data Analytics (Python)', issuer: 'TAFE, BUBT', year: '2026', code: 'DATA', meaning: 'Analysing data with the Python programming language.' },
  { name: 'Android Development', issuer: 'Universal Technology Corporation', year: '2021', code: 'APP', meaning: 'Making apps for Android phones.' },
];

export const publications = [
  {
    title: 'Analyzing Regional Variations in Bangla Speech: A Voice Classification using MFCCs',
    venue: 'Intl. Conf. on Artificial Intelligence for Sustainable Engineering and Innovation (ICAISEI), 2026',
  },
];

export const education = [
  { degree: 'B.Sc. in Computer Science & Engineering', school: 'Bangladesh University of Business & Technology (BUBT)', period: 'Aug 2022 — Dec 2026' },
  { degree: 'Diploma in Computer Technology', school: 'Feni Polytechnic Institute', period: 'Aug 2017 — Apr 2022' },
];
