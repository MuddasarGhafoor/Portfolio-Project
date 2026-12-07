// src/types/index.ts

export interface HeroData {
  name: string;
  roles: string[];
  intro: string;
  primaryCta: {
    text: string;
    link: string;
  };
  secondaryCta: {
    text: string;
    link: string;
  };
  profileImage: string;
}

export interface SocialLink {
  id?: number;
  name: string;
  url: string;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
}

export interface AboutData {
  title: string;
  subtitle: string;
  paragraphs: string[];
  focusAreas: string[];
  achievements: Achievement[];
}

export interface Stat {
  id: number;
  icon: string;
  label: string;
  value: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  featured: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  line: string;
}

export interface JourneyItem {
  id: number;
  title: string;
  institute: string;
  date: string;
}

export interface JourneyData {
  experience: JourneyItem[];
  education: JourneyItem[];
}

export interface ContactData {
  email: string;
  phone: string;
  address: string;
  responseTime: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface FooterData {
  brand: {
    name: string;
    tagline: string;
    description: string;
  };
  copyright: {
    year: number;
    name: string;
    text: string;
  };
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: number;
  order: number;
  slug: string;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
  fullDescription: string;
  problem: string;
  solution: string;
  techStack: string[];
  metrics: Metric[];
  images: string[];
  video?: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface FullData {
  hero: HeroData;
  socialLinks: SocialLink[];
  about: AboutData;
  stats: Stat[];
  services: Service[];
  testimonials: Testimonial[];
  journey: JourneyData;
  contact: ContactData;
  faqs: FAQ[];
  footer: FooterData;
  projects: Project[];
}