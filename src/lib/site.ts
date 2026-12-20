import type { Metadata } from "next";

export const SITE_DOMAIN = "www.sashticonstruction.com";
export const APEX_DOMAIN = "sashticonstruction.com";
export const SITE_URL = `https://${SITE_DOMAIN}`;

export interface SitemapRoute {
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}

export const SITE_ROUTES: SitemapRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about-us/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/", changeFrequency: "weekly", priority: 0.9 },
  {
    path: "/building-construction-company-salem/",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/residential-construction-company-salem/",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/commercial-construction-company-salem/",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/interior-design-construction-company-salem/",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/building-contractors-salem/",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/architectural-planning-salem/",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/services/2d-planning-salem/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/3d-planning-salem/", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/services/vastu-planning-salem/",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/contact-us/", changeFrequency: "monthly", priority: 0.8 },
];

/** Creates route metadata with a canonical URL and Open Graph URL on the www domain. */
export function createCanonicalMetadata(path: string): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return {
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      url: `${SITE_URL}${normalizedPath}`,
    },
  };
}
