import type { Metadata } from "next";
import {
  DM_Sans,
  IBM_Plex_Mono,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { portfolioContent } from "@/data/content";
import "./globals.css";

/* Token Set A fonts (Obsidian Editorial) */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-a-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-a-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-a-mono",
  display: "swap",
});

/* Token Set B fonts (Graphite Systems) */
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-b-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-b-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-b-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioContent.identity.name} — ${portfolioContent.identity.role}`,
  description: portfolioContent.identity.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontClasses = [
    instrumentSerif.variable,
    inter.variable,
    jetbrainsMono.variable,
    spaceGrotesk.variable,
    dmSans.variable,
    ibmPlexMono.variable,
  ].join(" ");

  return (
    <html lang="en" className={fontClasses}>
      <body>{children}</body>
    </html>
  );
}
