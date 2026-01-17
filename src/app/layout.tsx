import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header, Footer } from "@/components/layout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clear Choice Services | Professional Cleaning Solutions",
  description: "Clear Choice Services provides professional residential and commercial cleaning services. Trusted, reliable, and thorough cleaning solutions for your home or business.",
  keywords: ["cleaning services", "professional cleaning", "residential cleaning", "commercial cleaning", "deep cleaning"],
  authors: [{ name: "Clear Choice Services" }],
  openGraph: {
    title: "Clear Choice Services | Professional Cleaning Solutions",
    description: "Professional residential and commercial cleaning services you can trust.",
    type: "website",
    locale: "en_US",
    siteName: "Clear Choice Services",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
