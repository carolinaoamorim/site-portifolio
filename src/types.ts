export interface SocialLink {
  label: string;
  href: string;
  /** Inline SVG icon markup. */
  icon: string;
}

export interface Profile {
  name: string;
  fullName: string;
  roles: string[];
  tagline: string;
  location: string;
  email: string;
  phone: string;
  photo: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  period: string;
  location: string;
  highlight?: string;
  logo?: string;
}

export interface Photo {
  src: string;
  caption?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  photo?: Photo;
}

export interface ResearchItem {
  title: string;
  institution: string;
  period: string;
  location: string;
  bullets: string[];
  repo?: string;
  photos?: Photo[];
}

export type ProjectCategory =
  | "Research"
  | "Data & AI"
  | "Web & Apps"
  | "Games";

export interface Project {
  name: string;
  year: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
  /** GitHub repository URL, when public. */
  repo?: string;
  /** Live demo / deployed URL, when available. */
  live?: string;
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface LanguageSkill {
  language: string;
  level: string;
  /** Proficiency 0–100 for the meter. */
  proficiency: number;
}
