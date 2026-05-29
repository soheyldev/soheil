import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  person: {
    name: "Soheil Azimi",
    title: "Senior Software Engineer",
    location: "Tehran, Iran",
    currentCompany: "Behsazan Mellat Company",
    email: "devsoheyl@gmail.com",
    avatar: "/images/avatar.jpg",
    profileImage: "/images/profile.jpg",
    availability: "Available for work"
  },

  home: {
    about: "I build reliable, scalable and maintainable software products. My work focuses on clean architecture, useful interfaces, performance, and solving real business problems through technology.",
    experience: "+10",
    deliveredProject: "20",
    productFocused: "100%"
  },

  intro: {
    eyebrow: "Portfolio",
    headline: "Turning complex problems into robust software solutions.",
    description:
      "I’m a Senior Software Engineer focused on building scalable, maintainable, and high-performance applications. I enjoy solving complex technical problems, improving system architecture, and delivering reliable products that create real business impact."
  },

  projects: [
    {
      title: "Risk-Based Approach (RBA) to Customer Ranking",
      description:
        "A clean product experience for an AI-powered laboratory platform.",
      year: "2024",
      role: "Architect, Developer, Project Manager",
      href: "#",
      image: "/images/project-morva.jpg",
      company: "Behsazan Mellat"
    },
    {
      // title: "Suspicious Transaction and Activity Detection Rules",
      title: "Anti-Money Laundering (AML) Detection Rules",
      description:
        "Design system and web experience for a modern SaaS product.",
      year: "2023",
      role: "Developer",
      href: "#",
      image: "/images/project-rectangle.jpg",
      company: "Behsazan Mellat"
    },
    {
      title: "Suspicious Transaction and Activity Report",
      description:
        "A minimal productivity platform made for small creative teams.",
      year: "2026",
      role: "Architect, Developer, Project Manager",
      href: "#",
      image: "/images/project-simply.jpg",
      company: "Behsazan Mellat"
    }
  ],

  products: [
    {
      title: "Portafo",
      description:
        "A portfolio template for designers and creative professionals.",
      badge: "Template",
      href: "#"
    },
    {
      title: "Faktur Invoice",
      description:
        "A lightweight invoice manager for freelancers and agencies.",
      badge: "Product",
      href: "#"
    },
    {
      title: "Goven",
      description:
        "A governance dashboard concept for modern web platforms.",
      badge: "Side Project",
      href: "#"
    },
    {
      title: "Subtle Folio",
      description:
        "A clean Framer-inspired portfolio template with elegant sections.",
      badge: "Framer",
      href: "#"
    }
  ],

  about: {
    paragraphs: [
      "With nearly a decade of experience in banking and data-driven industries, I bridge the gap between complex technical execution and business needs. My expertise spans software architecture, business intelligence, and AI-powered solutions. I am passionate about building scalable, value-driven systems and mentoring others in Python development."
    ]
  },

  contact: {
    title: "Software Project Inquiry",
    description:
      "If you need help building a product, improving system architecture, or scaling engineering efforts, send me a message with a few details about your project."
  },

  socials: [
    {
      label: "Github",
      href: "https://github.com/soheyldev"
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/mlsoheyl"
    },
    {
      label: "Telegram",
      href: "https://t.me/soheyldevc"
    },
    {
      label: "Instagram",
      href: "https://instagram.com/soheyl.dev"
    }
  ],

  skills: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "Pydantic", "pytest", "JavaScript", "TypeScript", "React", "Next.js", "PostgreSQL", "Microsoft SQL Server", "IBM Db2 for z/OS", /*"Db2 for LUW",*/
          "IBM Cognos Analytics", "IBM InfoSphere DataStage and QualityStage Designer client", "Celery", "RabbitMQ", "Linux", "Docker"  ],
  hobbies: ["Tennis", "Movies", "Series", "Book", "Chess"],
  educations: [
  {
    id: 1,
    title: "Artificial Intelligence and Robotics",
    description: "Thesis Title: Detecting Camouflage Objects using Deep Learning",
    degree: "MSc",
    average: "18.42",
    year: "March 2026",
    university: "Azad University",
  },
  {
    id: 2,
    title: "Software Engineering",
    description: "Final Project: Market Basket Analysis using Association Rules",
    degree: "BA",
    average: "17.68",
    year: "July 2020",
    university: "Azad University",
  },
  {
    id: 3,
    title: "Computer programming",
    description: "Final Project: Online Shop Website",
    degree: "AS",
    average: "16.03",
    year: "Jan 2018",
    university: "Applied Science and Technology",
  },
  ],
  experiences: [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Behsazan Mellat Company",
    from: "Oct 2025",
    to: "Current",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  {
    id: 2,
    title: "Instructor",
    company: "ICE School",
    from: "Jan 2025",
    to: "Feb 2026",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  {
    id: 3,
    title: "Senior Software Engineer",
    company: "Behsazan Mellat Company",
    from: "Mar 2023",
    to: "Oct 2025",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "Adorateb",
    from: "Fep 2023",
    to: "Mar 2023",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  {
    id: 5,
    title: "Instructor",
    company: "CanDo",
    from: "Jan 2023",
    to: "Jan 2024",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  {
    id: 6,
    title: "Project Manager",
    company: "Tamin Ayandeh Insurance Broker",
    from: "Aug 2020",
    to: "Apr 2022",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  {
    id: 7,
    title: "Data Analyst",
    company: "Tamin Ayandeh Insurance Broker",
    from: "Dec 2014",
    to: "Aug 2020",
    detail: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed",
  },
  ]
};
