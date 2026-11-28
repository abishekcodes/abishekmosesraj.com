import { LucideIcon } from 'lucide-react';
import { BrandIconName } from '@/components/UI/BrandIcon';

// Skills
export interface Skill {
  id: number;
  icon: LucideIcon;
  brandIcon?: BrandIconName;
  title: string;
  description: string;
  metric?: string;
  metricLabel?: string;
}

// Experience
export interface TechStack {
  name: string;
  icon: string;
  variant?: string;
  custom?: boolean;
}

export interface Experience {
  id: number;
  company: string;
  position: string;
  duration: string;
  achievements: string[];
  techStack: TechStack[];
}

// Projects
export interface Project {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  techStack: string[];
  role: string;
  status: 'production' | 'poc';
  company: string;
  liveUrl?: string;
  blogUrl?: string;
  problem: string;
  solution: string;
  impact: string[];
  highlights: string[];
  learnings: string;
  note?: string;
}

// Showcase Apps
export interface ShowcaseApp {
  id: string;
  logo: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  techStack: string[];
  url: string;
  privacyUrl: string;
  termsUrl: string;
  accent: 'blue' | 'green' | 'purple';
}

// Poems
export interface Poem {
  id: string;
  title: string;
  preview: string;
  fullContent: string;
  pubDate: string;
  link: string;
  thumbnail: string | null;
  imageCaption: string | null;
}

// Articles
export interface Article {
  id: number;
  title: string;
  description: string;
  url: string;
  date: string;
  readTime: string;
  tags: string[];
}

// LinkedIn posts (data/linkedin-posts.json)
export interface LinkedInPost {
  /** Unique slug, e.g. "2026-11-20-kafka-consumer-lag" */
  id: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  /** Link to the post on LinkedIn */
  url: string;
  /** Post body as plain text; line breaks are kept */
  text: string;
  tags?: string[];
  /** Optional image, served from public/ (e.g. "/posts/my-image.jpg") */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Larger original opened on click; defaults to src */
    fullSrc?: string;
  };
}

// Page Mode
export type PageMode = 'professional' | 'personal';

export interface PageModeContextType {
  mode: PageMode;
  toggleMode: () => void;
}
