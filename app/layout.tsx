import type { Metadata, Viewport } from 'next';
import { Anek_Latin, Noto_Sans } from "next/font/google";
import "./globals.css";
import { WebVitals } from "./web-vitals";
import { Suspense } from "react";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import Clarity from "@/components/analytics/Clarity";

const anekLatin = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-anek-latin",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
  weight: ["300", "500", "600"],
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  viewportFit: 'cover',
  themeColor: '#419372',
};

export const metadata: Metadata = {
  title: {
    default: "Avni - Field Data Collection & Monitoring Platform for NGOs",
    template: "%s | Avni"
  },
  description: "Digitize your field work with Avni - a powerful platform for case management, reporting, cohort studies, and mobile data collection. Built for NGOs and healthcare programs.",
  keywords: ["field data collection", "case management", "mobile health", "NGO software", "healthcare monitoring", "data collection platform", "digital field work", "mobile data collection", "NGO technology"],
  authors: [{ name: "Avni" }],
  creator: "Avni",
  publisher: "Avni",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  metadataBase: new URL('https://avniproject.org'),
  icons: {
    icon: '/logos/avni-logo.png',
    apple: '/logos/avni-logo.png',
  },
  openGraph: {
    title: "Avni - Field Data Collection & Monitoring Platform",
    description: "Digitize your field work with Avni - a powerful platform for case management, reporting, and mobile data collection.",
    url: 'https://avniproject.org',
    siteName: 'Avni',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Avni Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Avni - Field Data Collection & Monitoring Platform",
    description: "Digitize your field work with Avni - a powerful platform for case management, reporting, and mobile data collection.",
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anekLatin.variable} ${notoSans.variable}`}>
      <head>
        {/* Critical inline CSS for above-the-fold content */}
        <style dangerouslySetInnerHTML={{__html: `
          body{margin:0;font-family:system-ui,-apple-system,sans-serif}
          .hero-section{min-height:100vh;display:flex;align-items:center}
          img{max-width:100%;height:auto}
        `}} />
        
        {/* Preconnect only for fonts - critical path */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="font-noto">
        {children}
        {/* Visitor analytics: both stay off until their IDs are set in Netlify */}
        <Suspense fallback={null}><GoogleAnalytics /></Suspense>
        <Clarity />
      </body>
    </html>
  );
}
