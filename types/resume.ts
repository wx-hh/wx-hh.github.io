export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  blog: string;
  summary: string;
  avatar: string;
  status?: string;
  availability?: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  color: string;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface RadarPoint {
  skill: string;
  value: number;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  color: string;
  tech: string[];
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  tech: string[];
  highlights: string[];
  color: string;
  featured?: boolean;
  isVibe?: boolean;
  gallery?: string[];
}

export type AdvantageIcon = "target" | "rocket" | "bot" | "book" | "handshake";

export interface Advantage {
  icon: AdvantageIcon;
  title: string;
  desc: string;
}
