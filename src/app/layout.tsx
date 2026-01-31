import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { CommandPalette } from "@/components/CommandPalette";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://colinkenny.dev'),
  title: {
    default: "Colin Kenny – Full-Stack Developer",
    template: "%s – Colin Kenny",
  },
  description: "Full-stack developer building thoughtful tools, systems, and interfaces.",
  authors: [{ name: "Colin Kenny" }],
  creator: "Colin Kenny",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://colinkenny.dev",
    siteName: "Colin Kenny",
    title: "Colin Kenny – Full-Stack Developer",
    description: "Full-stack developer building thoughtful tools, systems, and interfaces.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Colin Kenny – Full-Stack Developer",
    description: "Full-stack developer building thoughtful tools, systems, and interfaces.",
  },
};

export function generateViewport() {
  return {
    themeColor: [
      { media: "(prefers-color-scheme: dark)", color: "#000000" },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <CommandPalette />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
