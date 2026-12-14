import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { CursorTrail, Grain } from "@/components/Effects";
import { portfolioContent } from "@/data/content";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display-base",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-base",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-base",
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
  ].join(" ");

  return (
    <html lang="en" className={fontClasses}>
      <body className="min-h-[100dvh] bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
        <Grain />
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
