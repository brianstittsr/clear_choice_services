import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Clear Choice Services",
  description: "Get in touch with Clear Choice Services for a free quote. Contact us for residential, commercial, deep cleaning, and move in/out cleaning services.",
  openGraph: {
    title: "Contact Us | Clear Choice Services",
    description: "Get in touch with Clear Choice Services for a free quote on professional cleaning services.",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
