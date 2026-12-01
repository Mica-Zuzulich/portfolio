export type TechKey =
  | "html"
  | "css"
  | "js"
  | "react"
  | "reactNative"
  | "php"
  | "node"
  | "express"
  | "postgres"
  | "mysql"
  | "tailwind"
  | "typescript"
  | "java"
  | "vite"
  | "expo"
  | "git"
  | "postman";

export type TimelineIconKey = "university" | "shield" | "laptop" | "briefcase" | "cloud";
export type SocialKey = "github" | "linkedin" | "email";

/** Texto con una palabra/frase resaltada (dorado + serif itálica). */
export interface HighlightedText {
  before?: string;
  highlight: string;
  after?: string;
}

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  brand: { monogram: string; name: string };
  greeting: string;
  role: string;
  tagline: string;
  bio: string[];
  email: string;
  siteUrl: string;
  cvUrl: string;
  availability: string;
  location: string;
  avatar: { src: string; alt: string };
  socials: SocialLink[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TimelineItem {
  icon: TimelineIconKey;
  title: string;
  place: string;
  date: string;
}

export interface CaseStudy {
  paragraphs: string[];
  videoEmbedUrl?: string;
  videoUrl?: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: TechKey[];
  image: string;
  imageAlt: string;
  links: { live?: string; code?: string };
  /** Si existe, la card enlaza a /projects/:slug en vez de a un sitio externo. */
  caseStudy?: CaseStudy;
}
