import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { CompanyValue, TeamMember, Stat } from "@/lib/types";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Clock,
  Shield,
  Leaf,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Clear Choice Services",
  description: "Learn about Clear Choice Services - our mission, values, and the dedicated team behind our professional cleaning services.",
  openGraph: {
    title: "About Us | Clear Choice Services",
    description: "Learn about our mission, values, and the dedicated team behind our professional cleaning services.",
    type: "website",
  },
};

const values: CompanyValue[] = [
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction is our top priority. We listen to your needs and deliver results that exceed expectations.",
  },
  {
    icon: Shield,
    title: "Trust & Reliability",
    description: "We build lasting relationships through consistent, dependable service you can count on every time.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in everything we do, from our cleaning techniques to customer service.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "We use environmentally responsible products and practices to protect your health and our planet.",
  },
];

const stats: Stat[] = [
  { value: "500+", label: "Happy Customers" },
  { value: "10+", label: "Years Experience" },
  { value: "15,000+", label: "Cleanings Completed" },
  { value: "98%", label: "Satisfaction Rate" },
];

const team: TeamMember[] = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    bio: "With over 15 years in the cleaning industry, Sarah founded Clear Choice Services with a vision to provide exceptional cleaning services with a personal touch.",
  },
  {
    name: "David Chen",
    role: "Operations Manager",
    bio: "David ensures our operations run smoothly and efficiently, coordinating our team to deliver consistent, high-quality service.",
  },
  {
    name: "Maria Rodriguez",
    role: "Customer Relations",
    bio: "Maria is dedicated to ensuring every customer has a positive experience, handling inquiries and feedback with care and professionalism.",
  },
  {
    name: "James Thompson",
    role: "Team Lead",
    bio: "James leads our cleaning teams with expertise and attention to detail, training staff to maintain our high standards.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              About Clear Choice Services
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              We&apos;re more than just a cleaning company. We&apos;re your partners in creating
              clean, healthy, and comfortable spaces where life and work thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16" aria-labelledby="story-heading">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 id="story-heading" className="mb-6 text-3xl font-bold text-foreground">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Clear Choice Services was founded in 2014 with a simple mission: to provide
                  professional cleaning services that truly make a difference in people&apos;s lives.
                  What started as a small team serving local homes has grown into a trusted name
                  in both residential and commercial cleaning.
                </p>
                <p>
                  Our founder, Sarah Mitchell, recognized that many cleaning services treated
                  their work as just another job. She believed that cleaning should be done with
                  care, attention to detail, and a genuine desire to improve the spaces where
                  people live and work.
                </p>
                <p>
                  Today, we continue to uphold those founding principles. Every member of our
                  team is trained not just in cleaning techniques, but in customer service and
                  professionalism. We treat every home and business as if it were our own.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4" role="list" aria-label="Company statistics">
              {stats.map((stat) => (
                <Card key={stat.label} className="text-center" role="listitem">
                  <CardContent className="pt-6">
                    <p className="text-4xl font-bold text-primary mb-2">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-muted/30 py-16" aria-labelledby="mission-vision-heading">
        <h2 id="mission-vision-heading" className="sr-only">Mission and Vision</h2>
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="bg-background">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                </div>
                <p className="text-muted-foreground">
                  To deliver exceptional cleaning services that enhance the quality of life for
                  our customers, while building lasting relationships based on trust, reliability,
                  and outstanding results. We strive to make every space we touch cleaner,
                  healthier, and more enjoyable.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-background">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Eye className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Our Vision</h3>
                </div>
                <p className="text-muted-foreground">
                  To be the most trusted and respected cleaning service provider in our community,
                  known for our commitment to excellence, environmental responsibility, and the
                  positive impact we make in the lives of our customers and team members.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16" aria-labelledby="values-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="values-heading" className="mb-4 text-3xl font-bold text-foreground">Our Core Values</h2>
            <p className="text-lg text-muted-foreground">
              These principles guide everything we do and define who we are as a company.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card key={value.title} className="text-center">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <value.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-muted/30 py-16 scroll-mt-20" aria-labelledby="team-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="team-heading" className="mb-4 text-3xl font-bold text-foreground">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground">
              Our dedicated team of professionals is committed to delivering exceptional service.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name} className="bg-background">
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-10 w-10 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="mb-1 text-lg font-semibold text-foreground text-center">
                    {member.name}
                  </h3>
                  <p className="mb-3 text-sm text-primary text-center">{member.role}</p>
                  <p className="text-sm text-muted-foreground text-center">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16" aria-labelledby="why-choose-heading">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 id="why-choose-heading" className="mb-4 text-3xl font-bold text-foreground">Why Choose Clear Choice?</h2>
            <p className="text-lg text-muted-foreground">
              Here&apos;s what sets us apart from other cleaning services.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col items-center text-center p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-7 w-7 text-primary" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Fully Insured</h3>
              <p className="text-muted-foreground">
                We carry comprehensive insurance coverage for your complete peace of mind.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-7 w-7 text-primary" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Vetted Staff</h3>
              <p className="text-muted-foreground">
                All team members undergo thorough background checks and professional training.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-7 w-7 text-primary" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Flexible Scheduling</h3>
              <p className="text-muted-foreground">
                We work around your schedule with convenient booking options and same-day service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" aria-labelledby="about-cta-heading">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center md:px-12">
            <div className="relative z-10">
              <h2 id="about-cta-heading" className="mb-4 text-3xl font-bold text-primary-foreground">
                Ready to Experience the Clear Choice Difference?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
                Join hundreds of satisfied customers who trust us with their cleaning needs.
                Get started with a free quote today.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link href="/contact">
                  Get Your Free Quote
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
