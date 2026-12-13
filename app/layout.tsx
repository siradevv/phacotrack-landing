import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { US_MONTHLY_USD, US_YEARLY_USD } from "@/lib/pricing";
import { APP_STORE_ID, APP_STORE_URL, MIN_IOS, SITE_URL } from "@/lib/links";
import { faqs } from "@/lib/faq";
import MotionRoot from "@/components/motion/MotionRoot";

const TITLE = "PhacoTrack — Cataract Surgery Logbook & Outcomes for iPhone";
const DESCRIPTION =
  "Scan a biometry printout to start a case, keep up with follow-ups, and see your refractive outcomes, SIA and complications against published standards. Free on iPhone.";
const SHARE_TITLE = "PhacoTrack — Know your numbers. Improve your surgery.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "PhacoTrack",
  keywords: [
    "cataract surgery logbook",
    "cataract surgery outcomes",
    "phaco",
    "refractive outcomes",
    "SIA calculator",
    "biometry scanning",
    "ophthalmology app",
  ],
  alternates: { canonical: "/" },
  // Safari on iPhone shows Apple's Smart App Banner with an Open/Get button.
  itunes: { appId: APP_STORE_ID },
  openGraph: {
    title: SHARE_TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/",
    siteName: "PhacoTrack",
    locale: "en_GB",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SHARE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0d" },
  ],
  colorScheme: "light dark",
};

// Prices are US App Store USD from lib/pricing.ts; other regions are
// localised on-device by StoreKit.
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "PhacoTrack",
    applicationCategory: "MedicalApplication",
    operatingSystem: `iOS ${MIN_IOS}.0 or later`,
    description: DESCRIPTION,
    url: SITE_URL,
    downloadUrl: APP_STORE_URL,
    offers: [
      { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
      {
        "@type": "Offer",
        name: "Pro Monthly",
        price: US_MONTHLY_USD.toFixed(2),
        priceCurrency: "USD",
        eligibleRegion: { "@type": "Country", name: "US" },
      },
      {
        "@type": "Offer",
        name: "Pro Yearly",
        price: US_YEARLY_USD.toFixed(2),
        priceCurrency: "USD",
        eligibleRegion: { "@type": "Country", name: "US" },
      },
    ],
    publisher: { "@type": "Organization", name: "PhacoTrack", url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `js` is added before first paint so scroll-reveal "before" states only
    // apply when the script that reveals them will run.
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="bg-surface text-ink antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-ink focus:shadow"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          // Static JSON built at compile time from our own constants.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <MotionRoot />
        <Analytics />
      </body>
    </html>
  );
}
