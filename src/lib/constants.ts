/**
 * Portfolio constants and data
 * All content for HET N TEJANI's portfolio
 */

export const PERSONAL_INFO = {
  name: "HET N TEJANI",
  initials: "HNT",
  title: "Software Developer",
  tagline: "Crafting clean, user-centric digital experiences that bridge technical functionality with intuitive design.",
  email: "tejanihet05@gmail.com",
  phone: "+91 9023611966",
  location: "Rajkot, Gujarat, India",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/het-tejani-50247a279/",
  github: "https://github.com/HetTejani",
  instagram: "https://www.instagram.com/hettejani_1804/",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Positions", href: "#positions" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_BIO = `Motivated Computer Engineering student specializing in UI/UX design and full-stack development. Proficient in HTML, CSS, JavaScript, Python, and C, dedicated to delivering clean, high-quality, user-centric digital experiences that bridge technical functionality with intuitive design.`;

export const HIGHLIGHT_ROLES = [
  "Full-Stack Developer",
  "UI/UX Enthusiast",
  "Problem Solver",
  "Computer Engineering Student",
] as const;

export const SKILLS = {
  frontend: {
    label: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
  },
  backend: {
    label: "Backend",
    items: [".NET Framework", "Node.js", "Express.js", "RESTful APIs"],
  },
  database: {
    label: "Database",
    items: ["SQL Server", "MySQL Server", "SQLite"],
  },
  tools: {
    label: "Platforms / Tools",
    items: ["VS Code", "Postman", "Figma", "GitHub", "XAMPP"],
  },
  soft: {
    label: "Soft Skills",
    items: ["Agile Methodologies", "Teamwork", "Problem Solving", "Critical Thinking", "Communication & Articulation"],
  },
} as const;

export const PROJECTS = [
  {
    id: "scms",
    title: "Service & Complaint Management System (SCMS)",
    subtitle: "Full-Stack Web Application",
    description: "A comprehensive full-stack web application enabling users to register and track service requests/complaints via a centralized platform. Built with React.js, Tailwind CSS, Node.js, Express.js, and MySQL. Features secure authentication, role-based dashboards, and scalable REST APIs.",
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
    features: [
      "Role-based authentication (User & Admin dashboards)",
      "Online complaint/service request registration",
      "Real-time tracking system",
      "RESTful backend APIs",
      "Responsive UI with React + Tailwind",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/HetTejani/SCMS-frontend",
    image: null,
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    subtitle: "Personal Developer Portfolio",
    description: "A personal portfolio showcasing skills in HTML, CSS, JavaScript, Python, C, and featured projects. Highlights Computer Engineering education, internships, achievements, and provides easy networking through integrated contact and social media links.",
    techStack: ["TypeScript", "React", "Tailwind CSS", "Vite"],
    features: [
      "Clean layout highlighting background and skills",
      "Project gallery with descriptions",
      "Contact + social media integration",
      "Achievements & leadership roles showcase",
      "Responsive design with Tailwind CSS",
    ],
    liveUrl: "https://het-tejani-portfolio.vercel.app/",
    githubUrl: "https://github.com/HetTejani/Portfolio-Website",
    image: null,
  },
  {
    id: "ratri-nukkad",
    title: "Ratri Nukkad",
    subtitle: "Restaurant Website",
    description: "Developed a responsive front-end restaurant website featuring table booking, food ordering, a contact form, and an integrated Instagram feed for enhanced user engagement.",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Responsive design for all devices",
      "Table booking system",
      "Food ordering interface",
      "Contact form integration",
      "Instagram feed integration",
    ],
    liveUrl: "https://ratri-nukkad-food-delivery.vercel.app/",
    githubUrl: "https://github.com/HetTejani/RatriNukkad_Food-Delivery",
    image: null,
  },
  {
    id: "inventory-management",
    title: "Inventory Management System",
    subtitle: "Desktop Application",
    description: "Built a desktop-based stock management application with CRUD operations, automated invoice generation, and real-time total billing to reduce manual effort.",
    techStack: ["C", ".NET Framework", "SQL Server"],
    features: [
      "CRUD operations for inventory",
      "Automated invoice generation",
      "Real-time billing calculations",
      "Stock tracking and alerts",
      "Report generation",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/HetTejani/INVENTORY-MANAGEMENT-SYSTEM",
    image: null,
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker Application",
    subtitle: "Personal Finance Tool",
    description: "Created a user-friendly tool for tracking daily expenses with a local database for data storage and an analysis view for budget monitoring.",
    techStack: ["Python", "SQLite"],
    features: [
      "Daily expense logging",
      "Category-based tracking",
      "Budget analysis view",
      "Local database storage",
      "Expense reports",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/HetTejani/Expence_tracker",
    image: null,
  },
] as const;

export const EDUCATION = [
  {
    degree: "Diploma in Computer Engineering",
    institution: "The CVM University - G. H. Patel College of Engineering and Technology(GCET)",
    period: "2023 – Present",
    grade: "CGPA 9.38 / 10",
    description: "Currently pursuing diploma with focus on software development and computer systems.",
  },
  {
    degree: "Class 12th (HSC)",
    institution: "Modi Schools",
    period: "2023",
    grade: "GSEB Board",
    description: "Completed higher secondary education with focus on science stream.",
  },
  {
    degree: "Class 10th (ICSE)",
    institution: "St. Paul's School",
    period: "2021",
    grade: "72%",
    description: "Completed secondary education under ICSE curriculum.",
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Full-Stack Developer",
    company: "Syndell Technologies",
    period: "Jan 2026 – Mar 2026",
    description: "Working as a Full-Stack Developer, building web applications and gaining hands-on experience with modern development practices while creating a project for college submission.",
    highlights: [
      "Building full-stack web applications using React.js and Node.js/Express.js",
      "Developing and integrating RESTful APIs for seamless data flow",
      "Managing databases with MySQL Server for efficient data storage",
      "Learning and implementing industry-standard development workflows",
    ],
  },
  {
    role: "Frontend Intern",
    company: "Reliance Industries Limited, Jamnagar",
    period: "May 2025 – June 2025",
    description: "Completed a summer internship gaining exposure to industrial processes, engineering operations, and professional workflows.",
    highlights: [
      "Redesigned the CHO Recruitment Form, improving usability and structure",
      "Learned practical procedures and safety protocols",
      "Strengthened technical awareness and work discipline",
    ],
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "1st Prize — IEEE Non-Technical Event",
    description: "Won first place in IEEE Non-Technical Event (2024)",
    type: "award",
  },
  {
    title: "Academic Excellence",
    description: "Maintaining CGPA of 9.38/10 in Computer Engineering Diploma",
    type: "academic",
  },
  {
    title: "Organizing Core Committee — Innostra'25",
    description: "Selected for the organizing core committee of the First Chapter of Innostra'25, contributing to event planning and execution",
    type: "leadership",
  },
  {
    title: "Discipline & Decoration Committee Lead",
    description: "Led the Discipline & Decoration Committee at Innostra'25, ensuring event quality and participant experience",
    type: "leadership",
  },
] as const;

export const POSITIONS_OF_RESPONSIBILITY = [
  {
    title: "Class Representative",
    organization: "All Semesters",
    period: "2023 – Present",
  },
  {
    title: "Ex-IEEE Member",
    organization: "Technical Club",
    period: "2024 – 2025",
  },
  {
    title: "Discipline Head",
    organization: "INNOSTRA'25 (Event Management)",
    period: "2025",
  },
  {
    title: "Core Committee Member",
    organization: "INNOSTRA'25",
    period: "2025",
  },
  {
    title: "Student Coordinator",
    organization: "Training & Placement Cell, GCET",
    period: "2025 – Present",
  },
] as const;
