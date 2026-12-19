import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { APEX_DOMAIN, SITE_URL } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sashti Construction – Building Your Vision with Quality and Excellence | Salem",
  description: "Your Trusted Construction Company in Salem. Specialising in residential building construction, commercial building construction, interior designing, architectural planning, 2D elevation planning, and 3D elevation planning.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Sashti Construction",
    title: "Sashti Construction – Building Your Vision with Quality and Excellence | Salem",
    description: "Your Trusted Construction Company in Salem. Specialising in residential building construction, commercial building construction, interior designing, architectural planning, 2D elevation planning, and 3D elevation planning.",
  },
  keywords: [
    "Sashti Construction",
    "Construction Company in Salem",
    "Builders in Salem",
    "Residential Construction Salem",
    "Commercial Building Salem",
    "Interior Designing Salem",
    "Architectural Planning Salem",
    "2D Elevation Planning",
    "3D Elevation Planning",
    "Salem Builders",
    "Civil Contractors Salem"
  ],
  authors: [{ name: "Sashti Construction" }],
  verification: {
    google: "HpstSIpvBl-y4AMAm0u2rK468yTMJawVjbDjfaTD1jc",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`scroll-smooth ${outfit.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KQBXQDWH"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-amber-400 selection:text-slate-950 font-sans"
      >
        <Script id="canonical-www-redirect" strategy="beforeInteractive">
          {`if (typeof window !== "undefined" && window.location.hostname === "${APEX_DOMAIN}") { window.location.replace("${SITE_URL}" + window.location.pathname + window.location.search + window.location.hash); }`}
        </Script>
        {children}
      </body>
    </html>
  );
}
