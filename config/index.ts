import type { Metadata } from "next";

import { SOCIALS } from "@/constants";

// Canonical deployed URL — used for metadata (sitemap.xml, robots.txt, and
// any absolute links Next.js needs to generate) rather than hardcoding the
// domain in multiple files.
export const SITE_URL = "https://spaceportfolio.netlify.app";

const title = "Haroun Bayoudh | Senior Full Stack Developer (PHP, React, AI)";
const description =
  "Portfolio of Haroun Bayoudh, a senior full-stack developer with 12+ years building eCommerce platforms, custom CMS solutions, and AI-integrated products with PHP, Laravel, Symfony, and React.";

// Shared by the Open Graph and Twitter Card previews below — the mascot
// used elsewhere on the site, doubling as the thumbnail link previews show
// on LinkedIn, X, Slack, WhatsApp, etc.
const socialPreviewImage = {
  url: "/astronaut-buddy.png",
  width: 640,
  height: 625,
  alt: "Haroun Bayoudh's AI assistant astronaut mascot",
};

export const siteConfig: Metadata = {
  // Needed so Next.js can resolve the Open Graph/Twitter metadata below into
  // absolute URLs — without it, sharing this link on LinkedIn, X, Slack,
  // WhatsApp, etc. previously fell back to a bare title with no description
  // or branded card.
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Haroun Bayoudh",
    title,
    description,
    locale: "en_US",
    images: [socialPreviewImage],
  },
  twitter: {
    card: "summary",
    title,
    description,
    creator: "@Aaronbayou1140",
    images: [socialPreviewImage],
  },
  // Previously a generic list of the starter template's own build tooling
  // (several entries -- "sonner", "next-themes", "tailwindcss-animate" --
  // aren't even dependencies of this project, see package.json; "vercel"
  // was wrong outright, since SITE_URL above shows this site is actually
  // deployed on Netlify) rather than terms describing Haroun or what this
  // site is about, which is what this metadata is for.
  keywords: [
    "Haroun Bayoudh",
    "full stack developer portfolio",
    "senior software engineer",
    "php developer",
    "laravel developer",
    "symfony developer",
    "ecommerce developer",
    "magento developer",
    "prestashop developer",
    "wordpress developer",
    "shopify developer",
    "react developer",
    "nextjs portfolio",
    "typescript",
    "javascript",
    "ai integration",
    "llm",
    "automation",
    "three.js",
    "framer-motion",
    "tailwindcss",
    "html",
    "css",
  ] as Array<string>,
  authors: {
    name: "Haroun Bayoudh",
    url: "https://github.com/tolgase",
  },
} as const;

// Schema.org structured data (JSON-LD), rendered as a <script> tag in the
// root layout. Search engines use this to understand the page describes a
// specific person rather than guessing from prose — it's what lets a
// result show Haroun's name, role and profile links directly (e.g. in
// Google's rich results / Knowledge Graph) instead of just the page title.
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Haroun Bayoudh",
  url: SITE_URL,
  image: `${SITE_URL}${socialPreviewImage.url}`,
  jobTitle: "Senior Full Stack Developer",
  description,
  sameAs: SOCIALS.map((social) => social.link),
} as const;
