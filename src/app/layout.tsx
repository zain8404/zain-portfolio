import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-space" });

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description:
    "Full-Stack MERN developer from Lahore. Web apps, dashboards, SaaS, AI automation, Shopify and WordPress sites for small businesses and startups.",
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: "Web apps, dashboards, SaaS and AI automation for small businesses and startups.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body>{children}</body>
    </html>
  );
}
