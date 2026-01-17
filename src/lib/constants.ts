/**
 * Application-wide constants and configuration
 */

// Company Information
export const COMPANY_INFO = {
  name: "Clear Choice Services",
  shortName: "Clear Choice",
  tagline: "Professional Cleaning Solutions",
  phone: "(123) 456-7890",
  phoneHref: "tel:+1234567890",
  email: "info@clearchoiceservices.com",
  emailHref: "mailto:info@clearchoiceservices.com",
  address: {
    street: "123 Business Ave, Suite 100",
    city: "City",
    state: "State",
    zip: "12345",
    full: "123 Business Ave, Suite 100, City, State 12345",
  },
  businessHours: {
    weekdays: "Mon-Fri: 8am-6pm",
    saturday: "Sat: 9am-4pm",
    sunday: "Sun: Closed",
  },
  mapsUrl: "https://maps.google.com",
} as const;

// Navigation Links
export const NAVIGATION_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;

// Service Types
export const SERVICE_TYPES = [
  "Residential Cleaning",
  "Commercial Cleaning",
  "Deep Cleaning",
  "Move In/Out Cleaning",
  "Other",
] as const;

// Social Media Links
export const SOCIAL_LINKS = {
  facebook: "#",
  twitter: "#",
  linkedin: "#",
  instagram: "#",
} as const;

// SEO Defaults
export const SEO_DEFAULTS = {
  siteName: "Clear Choice Services",
  locale: "en_US",
  type: "website",
} as const;
