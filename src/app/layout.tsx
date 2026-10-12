import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/navigation/header";
import { profile } from "@/data/portfolio";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: "Thant Sin Nyan | Software Developer, Data & AI Automation",
    template: "%s | Thant Sin Nyan",
  },
  description: profile.seoDescription,
  authors: [{ name: profile.name, url: profile.url }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: "Thant Sin Nyan | Software Developer, Data & AI Automation",
    description: profile.seoDescription,
    url: profile.url,
    images: [
      {
        url: "/images/og-portfolio.png",
        width: 1200,
        height: 630,
        alt: "Thant Sin Nyan — Software Developer, Data & AI Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thant Sin Nyan | Software Developer",
    description: profile.seoDescription,
    images: ["/images/og-portfolio.png"],
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};

export const viewport: Viewport = {
  themeColor: "#0A0D13",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${mono.variable} ${space.variable}`}
        id="top"
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
