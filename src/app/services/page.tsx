import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { COMPANY_INFO } from "@/lib/constants";
import type { ServiceItem, AdditionalService } from "@/lib/types";
import {
  Home,
  Building2,
  Sparkles,
  Truck,
  CheckCircle,
  ArrowRight,
  Calendar,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services | Clear Choice Services",
  description: "Explore our comprehensive cleaning services including residential, commercial, deep cleaning, and move in/out cleaning solutions.",
  openGraph: {
    title: "Our Services | Clear Choice Services",
    description: "Explore our comprehensive cleaning services for homes and businesses.",
    type: "website",
  },
};

const services: ServiceItem[] = [
  {
    id: "residential",
    icon: Home,
    title: "Residential Cleaning",
    description: "Keep your home spotless with our comprehensive residential cleaning services tailored to your needs.",
    longDescription: "Our residential cleaning service is designed to give you back your time while ensuring your home is always clean and welcoming. We customize our cleaning approach based on your specific needs and preferences.",
    features: [
      "Regular weekly, bi-weekly, or monthly cleaning",
      "Kitchen and bathroom deep sanitization",
      "Dusting and vacuuming all rooms",
      "Floor mopping and polishing",
      "Window sill and baseboard cleaning",
      "Trash removal and bed making",
    ],
    pricing: "Starting at $120",
    popular: true,
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Cleaning",
    description: "Professional cleaning solutions for offices, retail spaces, and commercial properties.",
    longDescription: "A clean workplace is essential for productivity and making a great impression on clients. Our commercial cleaning services are tailored to meet the unique needs of your business, with flexible scheduling to minimize disruption.",
    features: [
      "Office and workspace cleaning",
      "Reception and common area maintenance",
      "Restroom sanitization and restocking",
      "Break room and kitchen cleaning",
      "Floor care and carpet cleaning",
      "Window and glass cleaning",
    ],
    pricing: "Custom quotes available",
    popular: false,
  },
  {
    id: "deep",
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "Thorough deep cleaning services that reach every corner and leave your space refreshed.",
    longDescription: "Our deep cleaning service goes beyond regular cleaning to tackle built-up grime, hidden dust, and neglected areas. Perfect for spring cleaning, post-renovation cleanup, or when your space needs extra attention.",
    features: [
      "Inside appliance cleaning (oven, refrigerator)",
      "Cabinet interior cleaning",
      "Light fixture and ceiling fan cleaning",
      "Baseboard and door frame detailing",
      "Grout and tile scrubbing",
      "Window track and blind cleaning",
    ],
    pricing: "Starting at $250",
    popular: false,
  },
  {
    id: "move",
    icon: Truck,
    title: "Move In/Out Cleaning",
    description: "Make your move stress-free with our detailed move-in and move-out cleaning services.",
    longDescription: "Moving is stressful enough without worrying about cleaning. Our move in/out cleaning service ensures your old place is spotless for the next occupants and your new home is fresh and ready for you to settle in.",
    features: [
      "Complete interior cleaning",
      "All appliance cleaning inside and out",
      "Cabinet and closet cleaning",
      "Wall spot cleaning and scuff removal",
      "Bathroom deep sanitization",
      "Garage sweeping (if applicable)",
    ],
    pricing: "Starting at $300",
    popular: false,
  },
];

const additionalServices: AdditionalService[] = [
  { name: "Window Cleaning", description: "Interior and exterior window cleaning" },
  { name: "Carpet Cleaning", description: "Deep carpet shampooing and stain removal" },
  { name: "Post-Construction", description: "Cleanup after renovation or construction" },
  { name: "Event Cleanup", description: "Before and after event cleaning services" },
  { name: "Organizing Services", description: "Help declutter and organize your space" },
  { name: "Laundry Services", description: "Wash, dry, and fold laundry" },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Our Cleaning Services
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              From routine maintenance to specialized deep cleaning, we offer comprehensive
              solutions to keep your space pristine and healthy.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16" aria-labelledby="main-services-heading">
        <h2 id="main-services-heading" className="sr-only">Main Services</h2>
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className={`scroll-mt-20 ${index % 2 === 1 ? "bg-muted/30 -mx-4 px-4 py-12 md:-mx-8 md:px-8 rounded-2xl" : ""}`}
                aria-labelledby={`${service.id}-heading`}
              >
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <service.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                      </div>
                      {service.popular && (
                        <Badge variant="secondary">Most Popular</Badge>
                      )}
                    </div>
                    <h3 id={`${service.id}-heading`} className="mb-4 text-3xl font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mb-6 text-lg text-muted-foreground">
                      {service.longDescription}
                    </p>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-5 w-5" aria-hidden="true" />
                        <span>Flexible scheduling</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-5 w-5" aria-hidden="true" />
                        <span>Same-day available</span>
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-primary mb-6">
                      {service.pricing}
                    </p>
                    <Button asChild size="lg">
                      <Link href="/contact">
                        Get a Quote
                        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <Card>
                      <CardHeader>
                        <CardTitle>What&apos;s Included</CardTitle>
                        <CardDescription>
                          Our {service.title.toLowerCase()} service includes:
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3" aria-label={`${service.title} features`}>
                          {service.features?.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="bg-muted/30 py-16" aria-labelledby="additional-services-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="additional-services-heading" className="mb-4 text-3xl font-bold text-foreground">
              Additional Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Need something specific? We offer a range of additional services to meet your unique needs.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service) => (
              <Card key={service.name} className="bg-background">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" aria-labelledby="services-cta-heading">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center md:px-12">
            <div className="relative z-10">
              <h2 id="services-cta-heading" className="mb-4 text-3xl font-bold text-primary-foreground">
                Not Sure Which Service You Need?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
                Contact us for a free consultation. We&apos;ll help you determine the best cleaning
                solution for your specific needs and budget.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">
                    Schedule a Consultation
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <a href={COMPANY_INFO.phoneHref} aria-label={`Call us at ${COMPANY_INFO.phone}`}>
                    Call {COMPANY_INFO.phone}
                  </a>
                </Button>
              </div>
            </div>
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
