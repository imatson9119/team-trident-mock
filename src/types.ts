export type JobType = "Contract" | "Contract-to-Hire" | "Direct Hire";

export type JobCategory =
  | "Offshore & Subsea"
  | "Energy & Renewables"
  | "Aerospace"
  | "Marine Operations";

export interface Job {
  slug: string;
  title: string;
  location: string;
  type: JobType;
  category: JobCategory;
  postedDate: string; // ISO
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  rotation?: string;
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "ul"; items: string[] };

export interface NewsArticle {
  slug: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  body: ArticleBlock[];
}

export type TeamGroup =
  | "Leadership"
  | "Finance & Administration"
  | "Operations & Recruiting";

export interface TeamMember {
  name: string;
  role: string;
  group: TeamGroup;
  bio: string;
  veteranBranch?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
  org: string;
}

export interface Service {
  slug: string;
  href: string;
  name: string;
  tagline: string;
  description: string;
  icon: string; // key resolved by ServiceIcon
}
