export type Experience = {
  role: string
  company: string
  period: string
  location?: string
  highlights: string[]
  /** The CV PDF shows this role as a single line without highlights. */
  brief?: boolean
}

export type Project = {
  name: string
  summary?: string
  country: string
  role: string
  stack: string[]
}

export type Expertise = {
  name: string
  description: string
  tags: string[]
  /** Accent colour of the card's icon. */
  mark: 'cyan' | 'violet' | 'pink' | 'lime'
}

export type Certification = {
  name: string
  issuer: string
  date: string
  verifyUrl: string
}

/** Section anchor id and its label in the nav and section kicker. Order sets the section numbers. */
export type Section = { id: string; label: string }

/** Text that may contain **bold** spans. */
export type RichText = string

/** A display headline: `lead`, a line break, then `accent` in the highlight colour, then an optional `tail`. */
export type Heading = {
  lead: string
  accent: string
  tail?: string
}

const reactTeamStack = [
  'React',
  'Syncfusion',
  'Material UI',
  'React Testing Library',
  'Jest',
  'Git',
  'GitHub',
  'Jira',
  'Scrum',
  'Jenkins',
  'SonarQube',
]

const languages = ['Bahasa Indonesia', 'English', 'Turkish']

export const cv = {
  name: 'Fachreza Ghifary',
  monogram: 'FZ',
  title: 'Full-stack Software Engineer',
  city: 'Jakarta',
  location: 'Jakarta, Indonesia',
  timezone: 'UTC+7',
  email: 'f_ghifary@hotmail.com',
  /** Printed on the CV PDF only, not shown on the web page. */
  phone: '+62 812 8981 6574',
  photo: '/mine-photo.jpg',
  cvPdf: '/Resume-Fachreza-Ghifary.pdf',
  /** The CV PDF's opening paragraph: `about` rewritten without "I". */
  profile:
    'Full-stack software engineer with more than 15 years of experience, working mostly in TypeScript and JavaScript: React and Next.js on the front end, Node.js with SQL and NoSQL databases behind it. Currently an Analyst Programmer at Mitrais, leading a team of front-end developers.',
  languages,
  siteLabel: 'Personal website',
  eyebrow: 'Full-stack Software Engineer · Team lead',
  headline: { lead: 'Building', middle: 'for the', outline: 'web' },
  tagline:
    'I build full-stack web applications in TypeScript, React and Node.js, and I lead development teams.',
  heroIntro:
    "I'm **Fachreza Ghifary**. I build full-stack web applications in TypeScript, React and Node.js, and I lead development teams." satisfies RichText,
  sections: [
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ] satisfies Section[],
  ui: {
    navContact: "Let's talk",
    heroCta: 'See my experience',
    scrollCue: 'Scroll down',
    education: 'Education',
    certifications: 'Certifications',
    showCredential: 'Show credential',
    contactCta: 'Message me on LinkedIn',
    downloadCv: 'Download CV (PDF)',
    backToTop: 'Back to top ↑',
  },
  heroArt: {
    label: 'Fig. 01',
    labelAccent: 'Full stack',
    terminalTitle: 'FZ_SYSTEMS.EXE',
    terminalLine: 'Make it work.',
    terminalAccent: 'Make it right.',
    caption: 'Writing software since 2010',
    alt: 'Retro computer illustration',
  },
  aboutHeading: { lead: 'Building software', accent: 'with a team.' } satisfies Heading,
  about: [
    "I'm a full-stack software engineer in Jakarta with more than 15 years of experience. I work mostly in TypeScript and JavaScript: React and Next.js on the front end, Node.js with SQL and NoSQL databases behind it.",
    "I'm an Analyst Programmer at **Mitrais**, where I lead a team of front-end developers.",
  ] satisfies RichText[],
  expertiseHeading: { lead: 'What I', accent: 'work on.' } satisfies Heading,
  expertiseBlurb: 'Front-end architecture, back-end services and the teams that build them.',
  expertise: [
    {
      name: 'Front-end architecture',
      description:
        'I plan how large React and Next.js apps fit together and help choose the technology for re-engineering projects.',
      tags: ['React', 'Next.js', 'TypeScript'],
      mark: 'cyan',
    },
    {
      name: 'Back-end and APIs',
      description:
        'I build APIs and services with Node.js and SQL databases, and have written VB.NET, SQL Server and SSRS code on Moxiworks.',
      tags: ['Node.js', 'Nest.js', 'SQL'],
      mark: 'violet',
    },
    {
      name: 'Micro frontends',
      description:
        'I split large front ends into parts with Module Federation so teams can release them separately.',
      tags: ['Module Federation', 'Webpack'],
      mark: 'pink',
    },
    {
      name: 'Team leadership',
      description:
        'I lead front-end developers at Mitrais and ran the engineering team as CTO at Deliverent.',
      tags: ['Agile/Scrum', 'Architecture decisions'],
      mark: 'lime',
    },
  ] satisfies Expertise[],
  experienceHeading: { lead: "Where I've", accent: 'worked.' } satisfies Heading,
  skillsLabel: 'Skills',
  projectsHeading: { lead: "Projects I've", accent: 'worked on.' } satisfies Heading,
  contactEyebrow: 'Working on something?',
  contactHeading: { lead: "Let's build", accent: 'something', tail: ' together.' } satisfies Heading,
  facts: [
    { label: 'Role', value: 'Full-stack Software Engineer' },
    { label: 'Based in', value: 'Jakarta, Indonesia' },
    {
      label: 'Focus',
      value: 'Full-stack web engineering and team leadership',
    },
    { label: 'Languages', value: languages.join(', ') },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fachrezaghifary/' },
  ],
  experience: [
    {
      role: 'Analyst Programmer',
      company: 'Mitrais',
      period: 'May 2021 – Present',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Build and maintain web applications and services for several projects with React and Next.js, working in Agile/Scrum.',
        'Built back-end features and reports with VB.NET, MS SQL Server and SSRS.',
        'Lead a team of front-end developers.',
        'Write unit tests with React Testing Library and Jest.',
        'Help design and select the technologies for a re-engineering project.',
        'Build a micro frontend architecture with Module Federation.',
      ],
    },
    {
      role: 'Fullstack Web Developer',
      company: 'Freelance',
      period: 'Jun 2018 – May 2021',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Built full-stack web apps with the MERN stack, RESTful APIs, GraphQL and Firebase.',
        'Worked directly with clients.',
      ],
    },
    {
      role: 'Chief Technology Officer',
      company: 'Deliverent',
      period: 'Jun 2018 – Nov 2019',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Managed a team of developers using Agile/Scrum.',
        'Led front-end, back-end and QA engineers.',
        'Migrated from a monolith to a microservice architecture.',
      ],
    },
    {
      role: 'Tour Operator',
      company: 'Self-employed',
      period: 'Jun 2014 – Nov 2021',
      location: 'Jakarta, Indonesia',
      brief: true,
      highlights: [
        'Ran sales and marketing.',
        'Set up a consortium of tour operators.',
        'Created a business place within the travel industry.',
      ],
    },
    {
      role: 'Software Architect',
      company: 'Freelance (project based)',
      period: 'Aug 2012 – Jun 2013',
      location: 'Turkey',
      highlights: [
        'Built an ERP and MRP system for a steel spiral pipe factory.',
        'Managed and maintained a desktop application.',
      ],
    },
    {
      role: 'Software Developer',
      company: 'SNI Consulting',
      period: 'Feb 2012 – Jul 2012',
      location: 'Istanbul, Turkey',
      highlights: [
        'Built a business-intelligence ERP modelled on SAP modules (PP, MM, SD, WM, QM) in Visual Basic.',
      ],
    },
    {
      role: 'Web Developer',
      company: 'Otomotiv Insani',
      period: 'Oct 2010 – Feb 2011',
      location: 'Istanbul, Turkey',
      highlights: [
        'Built a job-finder web application with PHP, HTML, XML, ColdFusion, Flash and MS SQL Server.',
      ],
    },
    {
      role: 'Software Specialist (Intern)',
      company: 'Türk Telekom',
      period: '2009 – 2010',
      location: 'Istanbul, Turkey',
      highlights: [
        'Built and maintained TTNET Vitamin, a student application, with .NET 3.5 and MS SQL Server.',
        'Developed and deployed CRM and HR web applications and integrated a third-party ERP, using ASP.NET, C# and JavaScript.',
      ],
    },
  ] satisfies Experience[],
  skills: [
    {
      category: 'Frontend',
      items: ['TypeScript and JavaScript', 'React', 'Next.js', 'Module Federation'],
    },
    {
      category: 'Backend and cloud',
      items: [
        'Node.js and Nest.js',
        'MySQL and PostgreSQL',
        'VB.NET',
        'MS SQL Server and SSRS',
        'AWS',
        'Docker and Kubernetes',
        'GitHub Actions',
      ],
    },
    {
      category: 'Leadership',
      items: [
        'Leading development teams',
        'Agile/Scrum',
        'Architecture decisions',
        'Teamwork and communication',
        'Time management and critical thinking',
      ],
    },
  ],
  education: [
    {
      school: 'Fatih University',
      degree: 'Bachelor of Science (BSc), Computer Engineering',
      period: '2006 – 2010',
    },
  ],
  certifications: [
    {
      name: 'Generative AI for NodeJs: OpenAI, LangChain – TypeScript',
      issuer: 'Udemy',
      date: 'Aug 2024',
      verifyUrl: 'https://www.udemy.com/certificate/UC-1927bd97-a476-4a53-a67e-e3d4f3483a82/',
    },
    {
      name: 'Go – The Complete Guide',
      issuer: 'Udemy',
      date: 'Mar 2024',
      verifyUrl: 'https://www.udemy.com/certificate/UC-7bd6a74d-f6c3-41f0-beef-3fd8ab27c4ca/',
    },
    {
      name: 'Next JS & React Js The Complete Guide',
      issuer: 'Udemy',
      date: 'Nov 2023',
      verifyUrl: 'https://www.udemy.com/certificate/UC-c2519e05-f197-43a5-bcd0-82a743ec09fb/',
    },
    {
      name: 'Microservice with Node JS and React',
      issuer: 'Udemy',
      date: 'May 2021',
      verifyUrl: 'https://www.udemy.com/certificate/UC-5a3ba7ad-a04a-4050-86b3-5501603c002a/',
    },
    {
      name: 'Algorithm & Data Structures',
      issuer: 'Udemy',
      date: 'Apr 2021',
      verifyUrl: 'https://www.udemy.com/certificate/UC-0dd6382f-dbe7-4b2f-b31b-687953f0f930/',
    },
    {
      name: 'React – The Complete Guide',
      issuer: 'Udemy',
      date: 'Sep 2020',
      verifyUrl: 'https://www.udemy.com/certificate/UC-d6c60f1b-dff5-488f-928f-0bf8ae606582/',
    },
    {
      name: 'The Web Developer Bootcamp',
      issuer: 'Udemy',
      date: 'Jun 2020',
      verifyUrl: 'https://www.udemy.com/certificate/UC-631fdc95-f996-4f3a-a297-9e875f45a3ce/',
    },
  ] satisfies Certification[],
  projects: [
    {
      name: 'Inmarsat',
      summary: 'Service and assurance',
      country: 'UK',
      role: 'Lead frontend developer',
      stack: [
        'React',
        'TypeScript',
        'Ant Design',
        'styled-components',
        'Inmarsat design system',
        'Trello',
        'Webpack',
        'Module Federation plugin',
        'Git',
        'GitHub',
        'GitHub Actions',
      ],
    },
    {
      name: 'Moxiworks',
      summary: 'Brokerage Management Platform',
      country: 'USA',
      role: 'Lead front-end developer',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Kendo React',
        'Tailwind',
        'Telerik',
        'React Testing Library',
        'Jest',
        'Git',
        'GitHub',
        'Buildkite',
        'SSMS',
        'MS SQL Server',
        'VB.NET',
        'SSRS',
        'Amazon S3',
        'Jira',
        'Scrum',
      ],
    },
    {
      name: 'Olive CAC JP',
      summary: 'Scheduling System Application',
      country: 'Japan',
      role: 'Front-end developer',
      stack: reactTeamStack,
    },
    {
      name: 'Deliverent',
      summary: 'Rental Application Platform',
      country: 'Indonesia',
      role: 'Chief Technology Officer',
      stack: reactTeamStack,
    },
    {
      name: 'MRP for Spiral Pipe Industry',
      country: 'Turkey',
      role: 'Software Engineer and Software Architect',
      stack: ['Visual Basic', 'MS SQL Server'],
    },
    {
      name: 'ERP for Spiral Pipe Industry',
      country: 'Turkey',
      role: 'Software Developer',
      stack: ['Visual Basic', 'MS SQL Server', 'ABAP', 'SAP'],
    },
    {
      name: 'Job Finder Web Application',
      country: 'Turkey',
      role: 'Software Developer',
      stack: ['PHP', 'ColdFusion', 'HTML', 'MS SQL Server'],
    },
    {
      name: 'TTNET Vitamin',
      summary: 'SaaS for students',
      country: 'Turkey',
      role: 'Software Specialist',
      stack: ['ASP.NET', 'C#', 'MS SQL Server'],
    },
  ] satisfies Project[],
}
