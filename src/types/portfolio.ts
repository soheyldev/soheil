export type SocialLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  description: string;
  year: string;
  role: string;
  href: string;
  image?: string;
  company: string;
};

export type Product = {
  title: string;
  description: string;
  badge?: string;
  href: string;
};

export type Education = {
  id: number;
  title: string;
  description: string;
  degree: string;
  average: string;
  year: string;
  university: string;
};

export type Experience = {
  id: number;
  title: string;
  company: string;
  from: string;
  to: string;
  detail: string;
};



export type PortfolioData = {
  person: {
    name: string;
    title: string;
    location: string;
    currentCompany: string;
    email: string;
    avatar: string;
    profileImage: string;
    availability: string;
  };
  home: {
    about: string;
    experience: string;
    deliveredProject: string;
    productFocused: string;
  };
  intro: {
    eyebrow: string;
    headline: string;
    description: string;
  };
  projects: Project[];
  products: Product[];
  about: {
    paragraphs: string[];
  };
  contact: {
    title: string;
    description: string;
  };
  socials: SocialLink[];
  skills: string[];
  hobbies: string[];
  educations: Education[];
  experiences: Experience[];
};
