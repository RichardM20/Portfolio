export interface PersonalInfo {
  name?: string;
  experience?: number;
  profileImage?: string;
  cvUrl?: string;
  cvEnUrl?: string;
}

export interface SocialLinks {
  linkedin?: string;
  github?: string;
  whatsapp?: string;
}

export interface Profile {
  personalInfo: PersonalInfo;
  socialLinks: SocialLinks;
}

export interface ProjectDescription {
  es: string;
  en: string;
}

export interface Project {
  id: string;
  title: string;
  description: ProjectDescription;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  featured?: boolean;
  to: string;
  date: string;
  details: ProjectDescription[];
}

export type Language = "es" | "en";
