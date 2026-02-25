import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Buildwyze — AI-Powered Automation Agency",
  description:
    "We design and deploy AI-powered automation infrastructure that transforms how businesses operate — from manual chaos to autonomous precision.",
  keywords: [
    "AI automation",
    "workflow automation",
    "AI agency",
    "business automation",
    "AI consulting",
    "system integration",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <body className="noise-overlay">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
