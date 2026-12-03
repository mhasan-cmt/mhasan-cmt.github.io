// All site content lives here. Edit this file to update the portfolio;
// the layout and sections read from these exports.

export const profile = {
  name: 'A S M Mahmudul Hasan',
  shortName: 'Mahmudul Hasan',
  role: 'Backend & Cloud Engineer',
  headline:
    'Java / Spring Boot engineer building production APIs, microservices and AI-driven contact-center systems on AWS.',
  location: 'Dhaka, Bangladesh',
  email: 'devmahmud.cse@gmail.com',
  github: 'https://github.com/mhasan-cmt',
  linkedin: 'https://www.linkedin.com/in/mhasancmt',
  resume: '/Resume.pdf',
  bio: [
    'I am a Java backend engineer with 4+ years of experience shipping production Spring Boot applications, REST APIs and microservices for US-based companies.',
    'At VoiceCradle I design AI-driven contact-center flows on Amazon Connect, combining Amazon Lex, LLM services and serverless AWS Lambda backends. I also implement Odoo ERP systems and data migrations as a contract consultant.',
    'I care about clean architecture, query performance and reliable delivery pipelines, and I hold the AWS Certified Solutions Architect – Associate credential.',
  ],
};

export const stats = [
  { value: '4+', label: 'Years building' },
  { value: '2×', label: 'AWS certified' },
  { value: '65+', label: 'Projects shipped' },
];

// Stickers scattered across the hero panel.
export const stickers = [
  'Java', 'Spring Boot', 'AWS', 'Amazon Connect', 'Lambda', 'DynamoDB',
  'PostgreSQL', 'Redis', 'Docker', 'Next.js', 'OpenSearch', 'Odoo',
];

export const skills = [
  { title: 'Languages', items: ['Java (8+)', 'SQL', 'Python', 'JavaScript', 'TypeScript'] },
  { title: 'Backend', items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'Microservices', 'JWT', 'WebSocket'] },
  { title: 'Cloud & DevOps', items: ['AWS Lambda', 'EC2', 'S3', 'IAM', 'Elastic Beanstalk', 'Docker', 'Nginx', 'Linux', 'GitLab CI/CD'] },
  { title: 'Contact Center & AI', items: ['Amazon Connect', 'Amazon Lex', 'IVR flows', 'LLM integration', 'OpenAI API', 'n8n'] },
  { title: 'Data', items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis', 'Flyway', 'OpenSearch', 'Kibana'] },
  { title: 'Testing & Tools', items: ['JUnit', 'Mockito', 'Maven', 'Git', 'Quartz', 'Odoo 19'] },
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'VoiceCradle, LLC',
    place: 'Remote · California, US',
    period: 'Feb 2023 — Present',
    points: [
      'Design and build AI-driven contact-center flows on Amazon Connect: IVR call flows, Amazon Lex bots and LLM-backed self-service.',
      'Develop event-driven serverless services with AWS Lambda (Java, Python) and DynamoDB for call routing, customer lookups and workflow automation.',
      'Designed the system architecture and real-time dashboards that let supervisors track queues, agents and call outcomes.',
      'Build Spring Boot REST APIs and microservices secured with Spring Security, tested with JUnit/Mockito, shipped with Docker and CI/CD.',
      'Review code, mentor junior developers and present new Amazon Connect AI capabilities to leadership.',
    ],
  },
  {
    role: 'ERP Software Consultant (Contract)',
    company: 'eBusiness Solutions, Inc.',
    place: 'Remote · Ohio, US',
    period: 'Jan 2026 — Present',
    points: [
      'Implement Odoo 19 ERP (accounting, CRM, sales, e-commerce) and develop custom modules and REST integrations.',
      'Migrate accounting data from QuickBooks and Tally Prime with chart-of-accounts mapping and Python ETL pipelines.',
    ],
  },
  {
    role: 'Junior Software Developer',
    company: 'USAHomeBid',
    place: 'Remote · Nevada, US',
    period: 'Jun 2022 — Feb 2023',
    points: [
      'Developed REST APIs and optimized Spring Data JPA/Hibernate queries, significantly reducing page load times.',
      'Built server-side pagination and advanced property search; integrated third-party APIs and the company CRM.',
      'Upgraded Spring Security, built automated PDF reports and audit trails, and led deployments.',
    ],
  },
  {
    role: 'Web Developer (Intern)',
    company: 'Skill Based IT — SBIT',
    place: 'Feni, Bangladesh',
    period: 'Dec 2021 — Mar 2022',
    points: ['Built a PHP web application with CRUD workflows and database integration during industrial training.'],
  },
  {
    role: 'Android Developer (Part-time)',
    company: 'Universal Technology Corporation',
    place: 'Feni, Bangladesh',
    period: 'Sep 2021 — Dec 2021',
    points: ['Built an eBook selling app for Android with authentication, sandbox payments and inventory management.'],
  },
];

export const projects = [
  {
    name: 'Charabodol (চারাবদল)',
    tagline: 'Plant swap marketplace',
    description:
      'Bilingual marketplace for plant owners in Dhaka to swap, give away or sell plants. Deal lifecycle modeled as a state machine, real-time WebSocket chat with read receipts, SEO-friendly server rendering.',
    stack: ['Java 21', 'Spring Boot 4', 'Next.js', 'PostgreSQL', 'Redis', 'MinIO', 'Docker', 'GitLab CI'],
    links: [{ label: 'Live', href: 'https://charabodol.connektifyglobal.com' }],
    featured: true,
  },
  {
    name: 'USAHomeBids',
    tagline: 'Real-estate bidding platform',
    description:
      'US property listing and bidding platform with timed bidding rounds, max-bid tracking, OpenSearch search, Quartz-scheduled alerts, GoHighLevel CRM, Amazon Connect and 2FA.',
    stack: ['Spring Boot', 'Spring Security', 'MySQL', 'OpenSearch', 'Quartz', 'AWS'],
    links: [{ label: 'Live', href: 'https://usahomebids.com' }],
    featured: true,
  },
  {
    name: 'Fitrack',
    tagline: 'Personal finance tracker',
    description:
      'Spring Boot backend and native Android app for tracking income, expenses and budgets, with JWT auth, OTP email verification, analytics dashboards and linear-regression spending forecasts.',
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
      'Led an ESP8266 + Blynk smart home system with solar integration, gas and motion detection, water-level pump control and remote monitoring.',
    stack: ['ESP8266', 'C++', 'Arduino', 'Blynk IoT'],
    links: [],
    featured: false,
  },
  {
    name: 'URL Shortener',
    tagline: 'Bit.ly-style REST service',
    description: 'REST service with custom slugs, click tracking and redirection.',
    stack: ['Spring Boot', 'Spring Data JPA', 'PostgreSQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/url-shortener' }],
    featured: false,
  },
  {
    name: 'Spring Boot MFA Demo',
    tagline: 'Multi-factor authentication',
    description: 'Reference implementation of multi-factor authentication with Spring Security.',
    stack: ['Spring Boot', 'Spring Security'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/spring-boot-mfa-demo' }],
    featured: false,
  },
  {
    name: 'WebSocket Chat',
    tagline: 'Real-time messaging',
    description: 'Chat app showcasing WebSocket messaging with Spring Boot.',
    stack: ['Spring Boot', 'WebSocket', 'JavaScript'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/chat-app-websocket-springboot' }],
    featured: false,
  },
  {
    name: 'OLK Stack',
    tagline: 'Observability demo',
    description: 'OpenSearch, Logstash and OpenSearch Dashboards log pipeline demo.',
    stack: ['OpenSearch', 'Logstash', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/OLK-Stack' }],
    featured: false,
  },
  {
    name: 'Website Time Tracker',
    tagline: 'Chrome extension',
    description: 'Lightweight Chrome extension that tracks time spent on websites.',
    stack: ['JavaScript', 'Chrome Extension APIs'],
    links: [{ label: 'GitHub', href: 'https://github.com/mhasan-cmt/website-time-tracker' }],
    featured: false,
  },
];

export const certifications = [
  { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', year: '2026', code: 'SAA-C03' },
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2026', code: 'CLF-C02' },
  { name: 'Odoo 19 Certified Functional', issuer: 'Odoo', year: '2026', code: 'ODOO' },
  { name: 'Amazon Connect Specialist', issuer: 'Amazon Web Services', year: '2023', code: 'CONNECT' },
  { name: 'Data Analytics (Python)', issuer: 'TAFE, BUBT', year: '2026', code: 'DATA' },
  { name: 'Android Development', issuer: 'Universal Technology Corporation', year: '2021', code: 'ANDROID' },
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
