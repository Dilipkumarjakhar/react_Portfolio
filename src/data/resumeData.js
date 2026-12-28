export const profile = {
  name: 'Dilip Jakhar',
  role: 'Senior Full Stack / Developer.',
  subtitle: 'MERN Stack, ASP.NET | AWS, SQL & MongoDB | Building AI Agents',
  location: 'Hyderabad, India',
  phone: '+91 8386832523',
  email: 'dilip.k.jakhar@email.com',
  linkedin: 'www.linkedin.com/in/dilipkumarjakhar/',
  github: 'github.com/Dilipkumarjakhar',
  summary:
    'Senior Full Stack / Developer with 4+ years of experience building REST services and web applications with Node.js, React and .NET Core, backed by SQL and NoSQL databases and deployed on AWS with CI/CD. Owns features from requirements through production in agile teams, and has built an AI agent that turns invoice errors into structured diagnoses and next actions.',
};

export const skillGroups = [
  {
    category: 'Languages',
    items: ['C/C++', 'C#', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Angular', 'Next.js', 'HTML5', 'CSS3', 'Tailwind', 'MUI', 'Ant Design', 'Bootstrap', 'OneUX'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', '.NET Core', 'ASP.NET MVC', 'Entity Framework', 'RESTful APIs'],
  },
  {
    category: 'Databases',
    items: ['SQL Server', 'Oracle (PL/SQL, APEX)', 'MongoDB', 'DynamoDB'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS (EC2, S3, Lambda, DynamoDB)', 'Docker', 'EKS/Kubernetes', 'Jenkins', 'CI/CD Pipelines', 'Splunk'],
  },
  {
    category: 'AI & Agents',
    items: ['LLM APIs (DeepSeek)', 'Streamlit', 'Agent Self-Checks', 'Rule-Based Fallbacks'],
  },
];

export const experiences = [
  {
    role: 'Full Stack Developer (MERN and ASP.NET)',
    company: 'ADP India, Hyderabad',
    period: 'Jul 2022 – Present',
    tech: ['Node.js', 'React', 'Angular', '.NET Core', 'SQL Server', 'MongoDB', 'Azure'],
    highlights: [
      'Built backend services in Node.js/Express and .NET Core and frontends in React and Angular, with data stored in SQL Server and MongoDB.',
      'Designed and implemented RESTful APIs for CRUD workflows and integrated third-party services into web applications.',
      'Optimized SQL Server performance by writing complex stored procedures and queries.',
      'Deployed applications to Azure and managed CI/CD pipelines.',
      'Maintained web applications using .NET Core, ASP.NET MVC and Entity Framework.',
    ],
  },
  {
    role: 'Invoice Portal (MERN Stack)',
    company: 'ADP India, Hyderabad',
    period: 'Jan 2026 – Present',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'AWS'],
    highlights: [
      'Built a full-stack portal to track the billing lifecycle from invoice generation to payment verification and Paid status.',
      'Designed a centralized MongoDB data layer and REST APIs in Node.js/Express to store, query and maintain invoice records and client payment states.',
      'Implemented automated tax and total calculations and real-time status tracking (Draft, Sent, Pending, Paid) in React; deployed on AWS.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Verzeo, Bangalore',
    period: 'May 2021 – Jul 2021',
    tech: ['HTML', 'CSS', 'JavaScript', 'Python', 'PostgreSQL'],
    highlights: [
      'Built responsive, cross-browser user interfaces with HTML, CSS and JavaScript.',
      'Developed a human skin-tone recognition system using HTML, CSS, JavaScript, Python and PostgreSQL.',
    ],
  },
];

export const education = {
  institution: 'Sha-Shib College Of Engineering Bangalore',
  degree: 'B.E. in Computer Science and Engineering',
  gpa: 'CGPA: 9.00/10',
  period: 'Aug 2017 - Jun 2021',
  coursework: [
    'Object Oriented Programming',
    'Databases',
    'Discrete Maths',
    'Data Structures and Algorithms',
    'Operating Systems',
    'Computer Networks',
  ],
  description:
    'Graduated with a strong foundation in algorithms, databases, and systems.',
};

export const awardsAndCerts = [
  { title: 'Gold Shining Star Award', issuer: 'ADP India, Hyderabad', date: 'Sep 2025' },
  { title: 'HTTP Essential Training', issuer: 'LinkedIn', date: 'May 2024' },
  { title: 'Fundamentals of Docker and Kubernetes', issuer: 'Scaler', date: 'Feb 2024' },
  { title: 'Low Level Design', issuer: 'Scaler', date: 'Nov 2023' },
  { title: 'Postman Certification', issuer: 'Postman', date: 'Nov 2023' },
  { title: 'Programming Foundations with JS, HTML & CSS', issuer: 'Coursera', date: 'May 2020' },
];

export const projects = [
  {
    id: 'AI Triage Agent',
    title: 'Invoice Error Triage Agent',
    badge: 'AI Agent',
    date: 'Dec 2026',
    tech: ['Python', 'Streamlit', 'DeepSeek API', 'Agent Self-Checks'],
    description:
      'Built an AI agent in Python and Streamlit that turns a pasted invoice error message into the issue type, root cause, recommended next action, and missing information—powered by DeepSeek API with a rule-based fallback and a self-check step.',
    impact: 'Tested on 5 sample inputs against 3 checks; deployed to Streamlit Community Cloud.',
    gradient: 'from-violet-600 via-purple-600 to-fuchsia-500',
    demoUrl: "https://my-agent-ugpfmw8vybyv6hhkfvbfve.streamlit.app/",
    githubUrl: "https://github.com/Dilipkumarjakhar/my-agent"
  },
  {
    id: 'HR Analytics',
    title: 'Open Requisition Dashboard',
    badge: 'Enterprise HR',
    date: 'Nov 2024',
    tech: ['React', 'Express.js', 'Node.js', 'MongoDB', 'IIS'],
    description:
      'Developed an interactive HR requisition dashboard that replaced manual Excel tracking and improved hiring pipeline visibility with real-time charts, one-click reporting, and role-based access control (RBAC).',
    impact: 'Surfaced hiring bottlenecks and reduced manual data-entry errors.',
    gradient: 'from-indigo-600 via-violet-600 to-purple-500',
  },
  {
    id: 'Workflow + APEX',
    title: 'Task Automation & Reporting',
    badge: 'MERN + APEX',
    date: 'Oct 2023',
    tech: ['MERN Stack', 'Oracle APEX', 'PL/SQL'],
    description:
      'Built a task automation dashboard that schedules, tracks, and manages workflows with automated scheduling, real-time status updates, and an Oracle APEX monthly reporting dashboard.',
    impact: 'Reduced manual intervention by 30% and visualized team KPIs in real time.',
    gradient: 'from-purple-600 via-fuchsia-600 to-pink-500',
  },
  {
    id: 'Flask PDF Tool',
    title: 'Automated PDF Data Extraction',
    badge: 'Doc Parser',
    date: 'Aug 2022',
    tech: ['React', 'Python', 'Flask', 'PyPDF2', 'Bootstrap'],
    description:
      'Built a document parsing application with a React frontend and Flask backend using PyPDF2 to extract structured text, embedded images, and metadata from multi-page PDFs.',
    impact: 'Reduced manual data extraction time by 80% across end-user workflows.',
    gradient: 'from-blue-600 via-indigo-600 to-violet-500',
  },
  {
    id: 'Bike Rental',
    title: 'Clone of ONNBike',
    badge: 'Full Stack Clone',
    date: 'Earlier Work',
    tech: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express.js'],
    description:
      'ONN Bikes is a two-wheeler rental booking website where users can book bikes for hourly, weekly, and monthly rides. Cloned with all major frontend and backend features.',
    impact: 'Built with Express.js & MongoDB for bike rental booking workflows.',
    gradient: 'from-emerald-600 via-teal-600 to-cyan-500',
    demoUrl: 'https://onnbikes-clone.herokuapp.com/',
    githubUrl: 'https://github.com/Dilipkumarjakhar/Clone-of-ONNBikes.com-in-Express',
  },
  {
    id: 'E-Commerce',
    title: 'Clone of Plumgoodness',
    badge: 'E-Commerce Clone',
    date: 'Earlier Work',
    tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    description:
      'Plumgoodness is an Indian e-commerce website for purchasing herbal skin products and cosmetics. Cloned the frontend with all major shopping and cart functionalities.',
    impact: 'Interactive product browsing, cart, and LocalStorage persistence.',
    gradient: 'from-pink-600 via-rose-500 to-fuchsia-500',
    demoUrl: 'https://plumgoodness-clone.netlify.app/',
    githubUrl: 'https://github.com/Dilipkumarjakhar/Clone-of-plumgoodness.com',
  },
  {
    id: 'Streaming UI',
    title: 'Clone of HBO Max',
    badge: 'Streaming Clone',
    date: 'Earlier Work',
    tech: ['React', 'Express', 'MongoDB', 'HTML', 'CSS', 'JavaScript'],
    description:
      'HBO Max streaming platform clone providing TV favorites, blockbuster movies, and Max Originals with a responsive media browsing experience.',
    impact: 'Full-stack streaming UI built with React, Express, and MongoDB.',
    gradient: 'from-indigo-700 via-purple-700 to-violet-600',
    demoUrl: 'https://livehbomax.netlify.app/',
    githubUrl: 'https://github.com/sumanghosh99/hbomax-clone',
  },
];
