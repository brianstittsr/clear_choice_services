"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { COMPANY_INFO, NAVIGATION_LINKS } from "@/lib/constants";
import { Menu, Phone } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <span className="text-xl font-bold text-primary-foreground">CC</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-bold text-primary">{COMPANY_INFO.shortName}</span>
            <span className="text-xl font-light text-foreground"> Services</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center md:space-x-6" aria-label="Main navigation">
          {NAVIGATION_LINKS.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex md:items-center md:space-x-4">
          <a
            href={COMPANY_INFO.phoneHref}
            className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-primary"
            aria-label={`Call us at ${COMPANY_INFO.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
          <Button asChild>
            <Link href="/contact">Get a Quote</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col space-y-6 pt-6">
              <Link href="/" className="flex items-center space-x-2" onClick={closeMenu}>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                  <span className="text-xl font-bold text-primary-foreground">CC</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-primary">{COMPANY_INFO.shortName}</span>
                  <span className="text-xl font-light text-foreground"> Services</span>
                </div>
              </Link>
              <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
                {NAVIGATION_LINKS.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col space-y-4 pt-4 border-t">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center space-x-2 text-lg font-medium text-foreground hover:text-primary"
                  aria-label={`Call us at ${COMPANY_INFO.phone}`}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <Button asChild size="lg" className="w-full">
                  <Link href="/contact" onClick={closeMenu}>
                    Get a Quote
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
