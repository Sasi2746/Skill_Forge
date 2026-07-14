import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0b0f",
};

export const metadata: Metadata = {
  title: "PlacementGPT — Complete CS Placement Preparation Platform",
  description: "Learn every CS concept, practice with 100+ questions, and test your placement readiness — all without university materials. DSA, DBMS, OS, CN, OOP, Aptitude & more.",
  keywords: ["placement preparation", "DSA practice", "campus placement", "learn CS concepts", "demo test", "coding practice", "DBMS", "operating systems", "computer networks", "aptitude"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
