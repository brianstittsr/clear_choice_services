import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { COMPANY_INFO } from "@/lib/constants";
import type { ServiceItem, Feature, Testimonial } from "@/lib/types";
import {
  Home,
  Building2,
  Sparkles,
  Truck,
  CheckCircle,
  Star,
  ArrowRight,
  Shield,
  Clock,
  Users,
} from "lucide-react";

const services: ServiceItem[] = [
  {
    icon: Home,
    title: "Residential Cleaning",
    description: "Keep your home spotless with our comprehensive residential cleaning services tailored to your needs.",
    href: "/services#residential",
  },
  {
    icon: Building2,
    title: "Commercial Cleaning",
    description: "Professional cleaning solutions for offices, retail spaces, and commercial properties.",
    href: "/services#commercial",
  },
  {
    icon: Sparkles,
    title: "Deep Cleaning",
    description: "Thorough deep cleaning services that reach every corner and leave your space refreshed.",
    href: "/services#deep",
  },
  {
    icon: Truck,
    title: "Move In/Out Cleaning",
    description: "Make your move stress-free with our detailed move-in and move-out cleaning services.",
    href: "/services#move",
  },
];

const features: Feature[] = [
  {
    icon: Shield,
    title: "Insured & Bonded",
    description: "Full coverage for your peace of mind",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book at times that work for you",
  },
  {
    icon: Users,
    title: "Trained Professionals",
    description: "Background-checked, experienced staff",
  },
  {
    icon: CheckCircle,
    title: "Satisfaction Guaranteed",
    description: "We're not happy until you are",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    content: "Clear Choice Services transformed my home! Their attention to detail is incredible, and the team is always professional and friendly.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    content: "We've been using Clear Choice for our office cleaning for over a year. Reliable, thorough, and great communication.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Property Manager",
    content: "Their move-out cleaning service is a game-changer. Properties are always ready for new tenants without any issues.",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="mb-4 flex" role="img" aria-label={`${rating} out of 5 stars`}>
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-4">
              Trusted by 500+ Happy Customers
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Professional Cleaning Services You Can{" "}
              <span className="text-primary">Trust</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Clear Choice Services delivers exceptional cleaning solutions for homes and businesses.
              Experience the difference with our dedicated team of professionals.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/contact">
                  Get a Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/services">View Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
      </section>

      {/* Features Section */}
      <section className="border-y bg-muted/30 py-12" aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">Why Choose Us</h2>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mb-1 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20" aria-labelledby="services-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="services-heading" className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground">
              From routine cleaning to specialized deep cleaning, we offer comprehensive solutions
              to meet all your cleaning needs.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="group transition-all hover:shadow-lg hover:border-primary/50">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <service.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-base">
                    {service.description}
                  </CardDescription>
                  <Link
                    href={service.href || "#"}
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    Learn more
                    <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 py-20" aria-labelledby="testimonials-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="testimonials-heading" className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="bg-background">
                <CardContent className="pt-6">
                  <StarRating rating={testimonial.rating} />
                  <blockquote>
                    <p className="mb-4 text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>
                  </blockquote>
                  <footer>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </footer>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" aria-labelledby="cta-heading">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center md:px-12">
            <div className="relative z-10">
              <h2 id="cta-heading" className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
                Ready for a Cleaner Space?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
                Get started today with a free, no-obligation quote. Our team is ready to help
                you achieve the clean, comfortable space you deserve.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">
                    Get Your Free Quote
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
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
