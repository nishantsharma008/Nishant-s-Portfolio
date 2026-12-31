import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";
import ScrollProgress from "./components/ScrollProgress";
import MagneticCursor from "./components/MagneticCursor";
import CinematicScroll from "./components/CinematicScroll";

import "lenis/dist/lenis.css";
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
  title: "Nishant's Portfolio",
  description: "Full-stack Developer Portfolio | Analytics & Data Enthusiast",
  icons: {
    icon: "/favicon.png?v=2",
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
  openGraph: {
    title: "Nishant's Portfolio",
    description: "Welcome to my developer portfolio",
    url: "https://nishantavien.vercel.app",
    siteName: "Nishant's Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Nishant's Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishant's Portfolio",
    description: "Developer Portfolio",
    images: ["/opengraph-image.png"],
  },
  keywords: ["portfolio", "developer", "full-stack", "react", "nextjs"],
  authors: [{ name: "Nishant" }],
  creator: "Nishant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <ScrollProgress />
        <MagneticCursor />
        <CinematicScroll />
        {children}
        
      </body>
    </html>
  );
}