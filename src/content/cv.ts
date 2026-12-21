export type Experience = {
  role: string
  company: string
  period: string
  location?: string
  highlights: string[]
}

export type Project = {
  name: string
  summary: string
  location: string
  role: string
  stack: string[]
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

export const cv = {
  name: 'Fachreza Ghifary',
  title: 'Software Engineer',
  location: 'Jakarta, Indonesia',
  email: 'f_ghifary@hotmail.com',
  tagline:
    'I build web applications in TypeScript and React, and I lead front-end teams.',
  summary:
    'Software developer with 10+ years of experience in TypeScript, JavaScript, and SQL and NoSQL databases.',
  about:
    'I am a software engineer in Jakarta with more than ten years of experience. I work mostly in TypeScript and JavaScript: React and Next.js on the front end, Node.js and SQL and NoSQL databases behind it. At Mitrais I lead a team of front-end developers.',
  facts: [
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Based in', value: 'Jakarta, Indonesia' },
    {
      label: 'Focus',
      value: 'Front-end engineering and team leadership, with full-stack experience in React and Node.js',
    },
    { label: 'Languages', value: 'Bahasa Indonesia, English, Turkish' },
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
        'Lead a team of front-end developers.',
        'Write unit tests with React Testing Library and Jest.',
        'Helped design and choose the technology for a re-engineering project.',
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
        'Moved the product from a monolith to microservices.',
      ],
    },
    {
      role: 'Tour Operator',
      company: 'Self-employed',
      period: 'Jun 2014 – Nov 2021',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Ran sales and marketing.',
        'Set up a consortium of tour operators.',
        'Set up a business within the travel industry.',
      ],
    },
    {
      role: 'Software Architect',
      company: 'Freelance (project based)',
      period: 'Aug 2012 – Jun 2013',
      location: 'Turkey',
      highlights: [
        'Built an ERP and MRP system for a steel spiral pipe factory.',
        'Maintained a desktop application.',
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
        'AWS',
        'Docker and Kubernetes',
        'GitHub Actions',
      ],
    },
    {
      category: 'Leadership',
      items: [
        'Leading front-end teams',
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
    { name: 'Generative AI for NodeJs: OpenAI, LangChain – TypeScript', issuer: 'Udemy', date: 'Aug 2024' },
    { name: 'Go – The Complete Guide', issuer: 'Udemy', date: 'Mar 2024' },
    { name: 'Next JS & React Js The Complete Guide', issuer: 'Udemy', date: 'Nov 2023' },
    { name: 'Microservice with Node JS and React', issuer: 'Udemy', date: 'May 2021' },
  ],
  projects: [
    {
      name: 'Inmarsat',
      summary: 'Service and assurance',
      location: 'UK',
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
      location: 'USA',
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
      location: 'Japan',
      role: 'Front-end developer',
      stack: reactTeamStack,
    },
    {
      name: 'Deliverent',
      summary: 'Rental Application Platform',
      location: 'Indonesia',
      role: 'Front-end developer',
      stack: reactTeamStack,
    },
    {
      name: 'MRP for the Spiral Pipe Industry',
      summary: 'Material requirements planning system',
      location: 'Turkey',
      role: 'Software Engineer and Software Architect',
      stack: ['Visual Basic', 'MS SQL Server'],
    },
    {
      name: 'ERP for the Spiral Pipe Industry',
      summary: 'Enterprise resource planning system',
      location: 'Turkey',
      role: 'Software Developer',
      stack: ['Visual Basic', 'MS SQL Server', 'ABAP', 'SAP'],
    },
    {
      name: 'Job Finder Web Application',
      summary: 'Job-finder web application',
      location: 'Turkey',
      role: 'Software Developer',
      stack: ['PHP', 'ColdFusion', 'HTML', 'MS SQL Server'],
    },
    {
      name: 'TTNET Vitamin',
      summary: 'SaaS for students',
      location: 'Turkey',
      role: 'Software Specialist',
      stack: ['ASP.NET', 'C#', 'MS SQL Server'],
    },
  ] satisfies Project[],
}
