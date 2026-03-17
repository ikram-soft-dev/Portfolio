import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Muhammad Ikram - Gen AI & Backend Developer",
  description: "Building intelligent, scalable, AI-powered backend systems",
  keywords: "AI developer, backend developer, Python, Flask, NLP, Machine Learning, GenAI",
  metadataBase: new URL("https://ikram.dev"),
  openGraph: {
    title: "Muhammad Ikram - Gen AI & Backend Developer",
    description: "Building intelligent, scalable, AI-powered backend systems",
    url: "https://ikram.dev",
    siteName: "Ikram Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ikram - Gen AI & Backend Developer",
    description: "Building intelligent, scalable, AI-powered backend systems",
    creator: "@ikram",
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
        className={`${inter.variable} font-sans antialiased bg-slate-950 text-slate-200 selection:bg-blue-500/30 selection:text-blue-200`}
      >
        {children}
      </body>
    </html>
  );
}
