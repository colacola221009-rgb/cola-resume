export interface Experience {
  id: string;
  company: string;
  role: string;
  department?: string;
  period: string;
  details: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  major: string;
  period: string;
  achievements: string[];
}

export interface Project {
  id: string;
  name: string;
  role: string;
  period: string;
  details: string[];
}

export interface SkillCategory {
  category: string;
  items: string;
}

export interface PortfolioItem {
  name: string;
  link: string;
}

export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    avatar: string;
  };
  education: Education[];
  internships: Experience[];
  research: Project[];
  leadership: Project[];
  skills: SkillCategory[];
  portfolio: PortfolioItem[];
}