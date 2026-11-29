import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { GlassRefractionFilters } from "@/components/main/glass-refraction-filters";
import { Navbar } from "@/components/main/navbar";
import { ScrollCompanion } from "@/components/main/scroll-companion";
import { ScrollProgress } from "@/components/main/scroll-progress";
import { StarsCanvas } from "@/components/main/star-background";
import { WhatsAppButton } from "@/components/main/whatsapp-button";
import { personJsonLd, siteConfig } from "@/config";
import { HeroThemeProvider } from "@/lib/hero-theme-context";
import { MotionProvider } from "@/lib/motion-provider";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#030014",
};

export const metadata: Metadata = siteConfig;

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden",
          inter.className
        )}
      >
        {/* Schema.org Person structured data — lets search engines
            attribute this page to Haroun specifically (name, role, profile
            links) instead of inferring it from prose, which is what can
            surface a richer result in Google search / the Knowledge
            Graph. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent-solid)] focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <HeroThemeProvider>
            <GlassRefractionFilters />
            <StarsCanvas />
            <ScrollProgress />
            <Navbar />
            {children}
            <Footer />
            <WhatsAppButton />
            <ScrollCompanion />
          </HeroThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
