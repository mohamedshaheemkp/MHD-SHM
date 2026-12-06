import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MHD SHM",
  description: "Next.js codebase mirrored from the MHD SHM Framer project.",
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
