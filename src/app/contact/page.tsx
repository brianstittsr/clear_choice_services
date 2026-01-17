"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { COMPANY_INFO, SERVICE_TYPES } from "@/lib/constants";
import type { ContactFormData, ContactInfoItem } from "@/lib/types";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Send,
} from "lucide-react";

const contactInfo: ContactInfoItem[] = [
  {
    icon: Phone,
    title: "Phone",
    content: COMPANY_INFO.phone,
    href: COMPANY_INFO.phoneHref,
    description: "Mon-Fri 8am-6pm, Sat 9am-4pm",
  },
  {
    icon: Mail,
    title: "Email",
    content: COMPANY_INFO.email,
    href: COMPANY_INFO.emailHref,
    description: "We respond within 24 hours",
  },
  {
    icon: MapPin,
    title: "Address",
    content: COMPANY_INFO.address.street,
    href: COMPANY_INFO.mapsUrl,
    description: `${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.state} ${COMPANY_INFO.address.zip}`,
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: COMPANY_INFO.businessHours.weekdays,
    href: null,
    description: `${COMPANY_INFO.businessHours.saturday}, ${COMPANY_INFO.businessHours.sunday}`,
  },
];

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData(initialFormData);
  };

  const handleReset = () => {
    setIsSubmitted(false);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Ready to experience the Clear Choice difference? Get in touch with us today
              for a free quote or to learn more about our services.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Get a Free Quote</CardTitle>
                  <CardDescription>
                    Fill out the form below and we&apos;ll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-8 w-8 text-green-600" aria-hidden="true" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold text-foreground">
                        Thank You!
                      </h3>
                      <p className="mb-6 text-muted-foreground">
                        Your message has been sent successfully. We&apos;ll be in touch soon!
                      </p>
                      <Button onClick={handleReset}>
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-foreground">
                            Full Name <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            aria-required="true"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium text-foreground">
                            Email Address <span className="text-destructive">*</span>
                          </label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            aria-required="true"
                          />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-medium text-foreground">
                            Phone Number
                          </label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="(123) 456-7890"
                            value={formData.phone}
                            onChange={handleChange}
                            aria-describedby="phone-hint"
                          />
                          <span id="phone-hint" className="sr-only">
                            Optional phone number for callback
                          </span>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="service" className="text-sm font-medium text-foreground">
                            Service Interested In
                          </label>
                          <Select
                            id="service"
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            aria-describedby="service-hint"
                          >
                            <option value="">Select a service</option>
                            {SERVICE_TYPES.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                          </Select>
                          <span id="service-hint" className="sr-only">
                            Select the type of cleaning service you are interested in
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">
                          Message <span className="text-destructive">*</span>
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Tell us about your cleaning needs, property size, preferred schedule, etc."
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          required
                          aria-required="true"
                        />
                      </div>
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full" 
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-4 text-2xl font-bold text-foreground">Get in Touch</h2>
                <p className="text-muted-foreground">
                  Have questions? We&apos;re here to help. Reach out to us through any of the
                  following channels and we&apos;ll respond as quickly as possible.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {contactInfo.map((item) => (
                  <Card key={item.title}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                          <item.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{item.title}</h3>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-primary hover:underline"
                              target={item.href.startsWith("http") ? "_blank" : undefined}
                              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            >
                              {item.content}
                            </a>
                          ) : (
                            <p className="text-foreground">{item.content}</p>
                          )}
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
              <Card className="overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" aria-hidden="true" />
                    <p className="text-muted-foreground">
                      Interactive map would be displayed here
                    </p>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </Card>

              {/* FAQ Teaser */}
              <Card className="bg-muted/50">
                <CardContent className="pt-6">
                  <h3 className="mb-2 font-semibold text-foreground">Have Questions?</h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Check out our frequently asked questions or give us a call. We&apos;re happy
                    to answer any questions you may have about our services.
                  </p>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/services">View Our Services</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
