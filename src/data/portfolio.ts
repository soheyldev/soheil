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
    availability: "Available for project"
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
      role: "Architecture, Developer, Project Manager",
      href: "#",
      image: "/images/project-morva.jpg"
    },
    {
      // title: "Suspicious Transaction and Activity Detection Rules",
      title: "Anti-Money Laundering (AML) Detection Rules",
      description:
        "Design system and web experience for a modern SaaS product.",
      year: "2023",
      role: "Developer",
      href: "#",
      image: "/images/project-rectangle.jpg"
    },
    {
      title: "Suspicious Transaction and Activity Report",
      description:
        "A minimal productivity platform made for small creative teams.",
      year: "2026",
      role: "Architecture, Developer, Project Manager",
      href: "#",
      image: "/images/project-simply.jpg"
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
      "I’m a Senior Software Engineer with nearly a decade of experience building software and data-driven solutions for banking, insurance, and pharmaceutical distribution businesses. My background spans software development, business intelligence, data warehousing, and project management.\
      Over the years, I’ve worked as a Business Intelligence Specialist, Senior Software Developer, Data Warehouse Specialist, and Project Manager, giving me a broad perspective on both technical execution and business needs. I focus on designing scalable systems, improving processes, and delivering reliable solutions that create measurable value.\
      Beyond my industry experience, I teach Python and enjoy helping others develop practical programming and problem-solving skills. Teaching has strengthened my ability to explain complex concepts clearly and communicate effectively with both technical and non-technical audiences.\
      I hold a Master’s degree in Artificial Intelligence and Robotics, with a thesis focused on Semantic Segmentation in computer vision. This academic background has shaped my interest in AI, data, and intelligent systems, and continues to influence the way I approach engineering challenges."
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
  ]
};
