export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface Skill {
  id: number;
  name: string;
  icon: string;
  category: string;
}

export interface Reference {
  id: number;
  name: string;
  role: string;
  phone: string;
  email: string;
}