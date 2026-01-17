/**
 * TypeScript interfaces and types for the application
 */

import type { LucideIcon } from "lucide-react";

// Navigation
export interface NavigationLink {
  name: string;
  href: string;
}

// Services
export interface ServiceItem {
  id?: string;
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
  longDescription?: string;
  features?: string[];
  pricing?: string;
  popular?: boolean;
}

export interface AdditionalService {
  name: string;
  description: string;
}

// Features
export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

// Testimonials
export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
}

// Team Members
export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

// Statistics
export interface Stat {
  value: string;
  label: string;
}

// Contact Information
export interface ContactInfoItem {
  icon: LucideIcon;
  title: string;
  content: string;
  href: string | null;
  description: string;
}

// Form Data
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

// Company Values
export interface CompanyValue {
  icon: LucideIcon;
  title: string;
  description: string;
}

// Social Links
export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
}
