const PortfolioConfig = {
  profile: {
    name: "Sanjana Chickpete",
    title: "Full-Stack Software Engineer",
    subtitle: "Building elegant solutions to complex digital challenges.",
    location: "Devanahalli, Karnataka, India",
    email: "sanjanachickpete@gmail.com",
    linkedin: "https://www.linkedin.com/in/sanjana-chickpete-447aa4418",
    github: "https://github.com/sanjanachickpete",
    resumeUrl: "#", // User can link their PDF CV here
    bio: "Passionate and detail-oriented Full-Stack Developer with a strong foundation in modern web architectures. Focused on creating user-centric digital experiences that blend high performance with stunning visual design. Continuously learning, innovating, and pushing the boundaries of what is possible on the web."
  },
  
  about: {
    tagline: "Bridging the gap between design and development",
    description: "I specialize in crafting robust backend systems and beautiful, responsive frontends. With a background in Computer Science and engineering, I bring a structured analytical approach to programming. My focus is on writing clean, maintainable, and scalable code that solves real-world problems. Whether building microservices or designing fluid UI animations, I strive for excellence in every pixel and query."
  },

  skills: [
    {
      category: "Frontend Development",
      items: [
        { name: "HTML5 / CSS3", level: 90 },
        { name: "JavaScript (ES6+)", level: 85 },
        { name: "React.js / Next.js", level: 80 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Responsive UI/UX", level: 95 }
      ]
    },
    {
      category: "Backend & Databases",
      items: [
        { name: "Node.js / Express.js", level: 80 },
        { name: "Python / Django", level: 75 },
        { name: "SQL (PostgreSQL, MySQL)", level: 80 },
        { name: "NoSQL (MongoDB)", level: 70 },
        { name: "RESTful API Design", level: 85 }
      ]
    },
    {
      category: "DevOps & Tools",
      items: [
        { name: "Git & GitHub", level: 90 },
        { name: "Docker", level: 65 },
        { name: "Postman", level: 85 },
        { name: "AWS (S3/EC2 basics)", level: 60 },
        { name: "Figma", level: 75 }
      ]
    }
  ],

  projects: [
    {
      title: "Apex E-Commerce Platform",
      description: "A feature-rich digital storefront complete with shopping cart state management, checkout validation, and interactive product filtering.",
      tech: ["Next.js", "Node.js", "MongoDB", "Stripe API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Nexus Task Analytics Hub",
      description: "A team collaboration dashboard featuring drag-and-drop Kanban boards, real-time activity feeds, and data charts visualizing project progress.",
      tech: ["React.js", "Express", "Socket.io", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Pulse Weather Forecast Engine",
      description: "A sleek geolocation-aware weather app showing dynamic weather animations, hourly trends, and 7-day reports with smooth transition states.",
      tech: ["HTML5", "CSS Grid/Flexbox", "Vanilla JS", "OpenWeather API"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "SafePass Password Custodian",
      description: "A secure local credentials safe with password strength analytics, AES-256 encryption emulation, and a custom browser extension interface.",
      tech: ["JavaScript", "Web Crypto API", "CSS Grid", "Chrome Extensions"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ],

  experience: [
    {
      role: "Full-Stack Developer Intern",
      company: "TechVantage Solutions",
      period: "2025 - Present",
      description: "Collaborated on engineering responsive admin panels, optimized backend queries to reduce database latency by 20%, and integrated secure third-party auth services."
    },
    {
      role: "Open Source Contributor",
      company: "GitHub Community",
      period: "2024 - 2025",
      description: "Contributed to UI component libraries, enhanced accessibility standards (WCAG compliance) for digital forms, and fixed layout bugs in modern web themes."
    }
  ],

  education: [
    {
      degree: "Bachelor of Engineering (B.E.) in Computer Science",
      school: "VTU Affiliate Institute",
      period: "2022 - 2026",
      description: "Relevant coursework in Data Structures, Algorithms, Web Technology, Database Systems, and Software Engineering. Maintained a high academic standing."
    }
  ]
};

// Export config so it can be imported or accessed globally
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PortfolioConfig;
}
