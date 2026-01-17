'use client';

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dumbbell,
  Heart,
  Zap,
  Trophy,
  CheckCircle,
  Star,
  ArrowRight,
  Shield,
  Clock,
  Users,
} from "lucide-react";

const categories = [
  {
    icon: Dumbbell,
    title: "Weight Training",
    description: "Premium dumbbells, barbells, and weight plates for building strength and muscle.",
    href: "/products?category=weights",
  },
  {
    icon: Heart,
    title: "Cardio Equipment",
    description: "Treadmills, ellipticals, and rowing machines for cardiovascular fitness.",
    href: "/products?category=cardio",
  },
  {
    icon: Zap,
    title: "Supplements",
    description: "High-quality protein powders, vitamins, and supplements for optimal performance.",
    href: "/products?category=supplements",
  },
  {
    icon: Trophy,
    title: "Accessories",
    description: "Yoga mats, resistance bands, and workout gear to enhance your training.",
    href: "/products?category=accessories",
  },
];

const features = [
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Premium products with warranty",
  },
  {
    icon: Clock,
    title: "Fast Shipping",
    description: "Quick delivery to your door",
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Fitness specialists ready to help",
  },
  {
    icon: CheckCircle,
    title: "Satisfaction Guaranteed",
    description: "Love it or return it",
  },
];

const testimonials = [
  {
    name: "Alex Thompson",
    role: "Fitness Enthusiast",
    content: "FitGear Pro has everything I need for my home gym. The quality is outstanding and the prices are unbeatable. Highly recommend!",
    rating: 5,
  },
  {
    name: "Maria Garcia",
    role: "Personal Trainer",
    content: "As a trainer, I trust FitGear Pro for my clients' equipment needs. Their supplements are pure and effective.",
    rating: 5,
  },
  {
    name: "David Lee",
    role: "Marathon Runner",
    content: "The cardio equipment from FitGear Pro helped me train for my first marathon. Fast shipping and excellent customer support.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="secondary" className="mb-4">
              Premium Fitness Equipment & Gear
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Elevate Your Fitness Journey with{" "}
              <span className="text-primary">FitGear Pro</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Discover top-quality fitness equipment, supplements, and accessories designed to help you achieve your goals.
              Shop with confidence and transform your workouts.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/products">Browse Categories</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </section>

      {/* Features Section */}
      <section className="border-y bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-1 font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              Shop by Category
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore our wide range of fitness products, from equipment to supplements,
              designed to support your health and wellness goals.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Card key={category.title} className="group transition-all hover:shadow-lg hover:border-primary/50">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-base">
                    {category.description}
                  </CardDescription>
                  <Link
                    href={category.href}
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    Shop now
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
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
                  <div className="mb-4 flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="mb-4 text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-16 text-center md:px-12">
            <div className="relative z-10">
              <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
                Ready to Transform Your Fitness?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90">
                Start your journey today with premium fitness gear. Our experts are here to help
                you reach your goals with the best equipment and supplements.
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/products">
                    Start Shopping
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
