import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthControls from "@/components/AuthControls";

import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = "https://wdd430-portfolio-six-psi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Armando Fernandez | Project Portfolio",
    template: "%s | Armando Fernandez",
  },
  description:
    "Explore Armando Fernandez's software development portfolio, including web applications, school projects, and full-stack development work.",
  keywords: [
    "Armando Fernandez",
    "software development",
    "web development",
    "Next.js",
    "React",
    "TypeScript",
    "portfolio",
  ],
  authors: [{ name: "Armando Fernandez" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Armando Fernandez | Project Portfolio",
    title: "Armando Fernandez | Project Portfolio",
    description:
      "Explore software development projects built with modern web technologies.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Armando Fernandez project portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Armando Fernandez | Project Portfolio",
    description:
      "Explore software development projects built with modern web technologies.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-gray-100 text-gray-900`}>
        <Suspense fallback={<div className="h-[68px] bg-slate-800" aria-hidden="true" />}>
          <Header />
        </Suspense>
        <Suspense fallback={<div className="h-9 border-b border-slate-200 bg-slate-100" aria-hidden="true" />}>
          <AuthControls />
        </Suspense>
        {children}
        <Footer />
      </body>
    </html>
  );
}
