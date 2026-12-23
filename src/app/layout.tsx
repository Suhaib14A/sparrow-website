import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyBar } from "@/components/StickyBar";
import { clinic } from "@/config/clinic";
import { clinicSchema } from "@/lib/seo";
import "./globals.css";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-lato", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  // Phone numbers are linked by hand, so browsers need not guess at them.
  formatDetection: { telephone: false },
  applicationName: clinic.name,
  category: "health",
  // Lets Google show full-size images and longer text previews.
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification: {
    ...(clinic.googleVerification && { google: clinic.googleVerification }),
    ...(clinic.bingVerification && { other: { "msvalidate.01": clinic.bingVerification } }),
  },
};

export const viewport: Viewport = { themeColor: "#e6f2f2", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={lato.variable} data-scroll-behavior="smooth">
      <body className="bg-paper">
        <a href="#main" className="btn btn-dark sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-6">
          Skip to content
        </a>
        <JsonLd data={clinicSchema} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="bg-night h-24 lg:hidden" />
        <StickyBar />
      </body>
    </html>
  );
}
