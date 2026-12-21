export type Experience = {
  role: string
  company: string
  period: string
  location?: string
  highlights: string[]
}

export const cv = {
  name: 'Fachreza Ghifary',
  title: 'Software Engineer',
  location: 'Jakarta, Indonesia',
  summary:
    '10+ years software developer. TypeScript/JavaScript, NoSQL/SQL databases.',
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
        'Develop and maintain web applications and services for multiple projects using React JS, Next JS, and Agile/SCRUM methodology.',
        'Lead a team of front-end developers.',
        'Conduct unit tests with React Testing Library and Jest.',
        'Involved in designing and selecting technologies for a re-engineering project.',
        'Develop micro frontend architecture with Module Federation.',
      ],
    },
    {
      role: 'Fullstack Web Developer',
      company: 'Freelance',
      period: 'Jun 2018 – May 2021',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Developed full-stack web apps with modern web technology (MERN stack), RESTful APIs, GraphQL and Firebase.',
        'Worked directly with clients.',
      ],
    },
    {
      role: 'Chief Technology Officer',
      company: 'Deliverent',
      period: 'Jun 2018 – Nov 2019',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Managed a team of developers with Agile/Scrum methodology.',
        'Led frontend, backend and QA engineers.',
        'Migrated from a monolith to a microservice architecture.',
      ],
    },
    {
      role: 'Tour Operator',
      company: 'Self-employed',
      period: 'Jun 2014 – Nov 2021',
      location: 'Jakarta, Indonesia',
      highlights: [
        'Managed sales and marketing.',
        'Created a consortium of tour operators.',
        'Created a business place within the travel industry.',
      ],
    },
    {
      role: 'Software Architect',
      company: 'Freelance (project based)',
      period: 'Aug 2012 – Jun 2013',
      location: 'Turkey',
      highlights: [
        'Developed an ERP and MRP for a steel spiral pipe factory.',
        'Managed and maintained a desktop application.',
      ],
    },
    {
      role: 'Software Developer',
      company: 'SNI Consulting',
      period: 'Feb 2012 – Jul 2012',
      location: 'Istanbul, Turkey',
      highlights: [
        'Developed a business-intelligence ERP modelled on SAP modules (PP, MM, SD, WM, QM) with Visual Basic.',
      ],
    },
    {
      role: 'Web Developer',
      company: 'Otomotiv Insani',
      period: 'Oct 2010 – Feb 2011',
      location: 'Istanbul, Turkey',
      highlights: [
        'Developed a job-finder web application with PHP, HTML, XML, ColdFusion, Flash and MS SQL Server.',
      ],
    },
    {
      role: 'Software Specialist (Intern)',
      company: 'Türk Telekom',
      period: '2009 – 2010',
      location: 'Istanbul, Turkey',
      highlights: [
        'Built and maintained the TTNET Vitamin student application with .NET 3.5 and MS SQL Server.',
        'Developed and deployed web applications for CRM and HR, and integrated third-party ERP, using ASP.NET, C# and JavaScript.',
      ],
    },
  ] satisfies Experience[],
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
}
