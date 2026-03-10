import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "../styles/globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

import { siteConfig } from "@/constants";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.title} & Systems Architect`,
  description: siteConfig.description,
  keywords: [
    "Digital Architect",
    "Software Architecture",
    "Lead Engineer",
    "Antigravity Engineering",
    "Full Stack Development",
    "Premium Web Design",
    "Next.js Architect",
    "Systems Engineering"
  ],
  authors: [{ name: siteConfig.author }],
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title} & Systems Architect`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${inter.variable} font-inter antialiased bg-white text-gray-900 overflow-x-hidden relative`}
      >
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}

