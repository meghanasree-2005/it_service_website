export interface ServiceSubItem {
  id: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  iconName: string; // Used to dynamic render Lucide icons
  shortDescription: string;
  fullDescription: string;
  subServices: ServiceSubItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Corporate" | "E-commerce" | "Marketing" | "Web Apps" | "Branding";
  description: string;
  image: string;
  technologies: string[];
  client: string;
  year: string;
  results: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  photo: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
  tags: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details: string[];
}

export interface TechnologyItem {
  name: string;
  category: "Frontend" | "Backend" | "E-commerce" | "Marketing/Analytics" | "Database";
  iconType: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  choices?: { text: string; action: string }[];
}

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  budget?: string;
  timeline?: string;
}
