import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { COMPANY_INFO, SOCIAL_LINKS } from "@/lib/constants";
import type { NavigationLink, SocialLink } from "@/lib/types";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const navigation: Record<string, NavigationLink[]> = {
  services: [
    { name: "Residential Cleaning", href: "/services#residential" },
    { name: "Commercial Cleaning", href: "/services#commercial" },
    { name: "Deep Cleaning", href: "/services#deep" },
    { name: "Move In/Out Cleaning", href: "/services#move" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about#team" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};

const socialLinks: SocialLink[] = [
  { name: "Facebook", href: SOCIAL_LINKS.facebook, icon: Facebook },
  { name: "Twitter", href: SOCIAL_LINKS.twitter, icon: Twitter },
  { name: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: Linkedin },
  { name: "Instagram", href: SOCIAL_LINKS.instagram, icon: Instagram },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t" role="contentinfo">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">CC</span>
              </div>
              <div>
                <span className="text-xl font-bold text-primary">{COMPANY_INFO.shortName}</span>
                <span className="text-xl font-light text-foreground"> Services</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">
              Professional cleaning services you can trust. We deliver exceptional results with attention to detail and customer satisfaction.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={`Follow us on ${item.name}`}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Services</h3>
            <nav aria-label="Services navigation">
              <ul className="space-y-3">
                {navigation.services.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Company</h3>
            <nav aria-label="Company navigation">
              <ul className="space-y-3">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Contact Us</h3>
            <address className="not-italic">
              <ul className="space-y-3">
                <li>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Call us at ${COMPANY_INFO.phone}`}
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{COMPANY_INFO.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Email us at ${COMPANY_INFO.email}`}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>
                      {COMPANY_INFO.address.street}
                      <br />
                      {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} {COMPANY_INFO.address.zip}
                    </span>
                  </div>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <nav aria-label="Legal navigation">
            <ul className="flex space-x-6">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
