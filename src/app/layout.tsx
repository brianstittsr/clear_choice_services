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
  title: "FitGear Pro | Premium Fitness Equipment & Accessories",
  description: "Shop premium fitness equipment, supplements, and accessories at FitGear Pro. Transform your workout with our wide selection of gym gear and nutrition products.",
  keywords: ["fitness equipment", "gym gear", "supplements", "workout accessories", "fitness store", "nutrition"],
  authors: [{ name: "FitGear Pro" }],
  openGraph: {
    title: "FitGear Pro | Premium Fitness Equipment & Accessories",
    description: "Your ultimate destination for premium fitness products and gear.",
    type: "website",
    locale: "en_US",
    siteName: "FitGear Pro",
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
