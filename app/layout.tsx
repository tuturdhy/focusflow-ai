import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FocusFlow AI — A Study Tool That Adapts to You",
  description:
    "FocusFlow transforms overwhelming study tasks into manageable steps and adapts when you get stuck. Designed for neurodivergent and all learners.",
  keywords: [
    "study tool",
    "ADHD",
    "productivity",
    "learning",
    "AI",
    "task management",
  ],
  openGraph: {
    title: "FocusFlow AI",
    description: "Don't make the student adapt to the tool. Make the tool adapt to the student.",
    url: "https://focusflow-ai.vercel.app",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#5B5CE2" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
