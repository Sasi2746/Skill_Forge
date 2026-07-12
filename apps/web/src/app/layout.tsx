import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlacementGPT — AI-Powered Career Preparation & Placement OS",
  description: "Your AI career mentor for placement preparation. Personalized roadmaps, DSA practice, resume analysis, mock interviews, and company-specific preparation — all in one intelligent platform.",
  keywords: ["placement preparation", "DSA practice", "campus placement", "AI mentor", "resume builder", "mock interview", "coding practice", "career guidance"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
