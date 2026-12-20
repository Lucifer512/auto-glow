import type { Metadata } from "next";
import { Anton, Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE, AREA_GROUPS } from "@/lib/data";
import { loadWidget } from "@/lib/reviews";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--f-display" });
const label = Barlow_Condensed({ weight: ["500", "600", "700"], subsets: ["latin"], variable: "--f-label" });
const body = Barlow({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--f-body" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: "Mobile Car Detailing Houston TX | Auto Glow",
  description: "Mobile car detailing and hand washes at your home or office in Houston, Katy, Sugar Land, Richmond and Rosenberg. Call (346) 208-2790.",
  icons: { icon: "/favicon.png" },
  openGraph: { siteName: SITE.name, type: "website", images: ["/img/washed-sport-car-6.jpg"] },
};

const ld = (rating: string, count: number) => ({
  "@context": "https://schema.org", "@type": "AutoWash", name: SITE.name, url: SITE.domain + "/", telephone: SITE.tel, email: SITE.email,
  logo: SITE.domain + "/img/logo.jpg", priceRange: "$125-$199",
  address: { "@type": "PostalAddress", addressLocality: "Houston", addressRegion: "TX", addressCountry: "US" },
  areaServed: AREA_GROUPS.flatMap(g => g.items).map(name => ({ "@type": "City", name: name + ", TX" })),
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "17:00" }],
  aggregateRating: { "@type": "AggregateRating", ratingValue: rating, reviewCount: count },
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fresh numbers at build time; falls back to the typed-in values if the widget is unreachable.
  const w = await loadWidget();
  const sum = w?.gbpLocationSummary;
  return (
    <html lang="en" className={`${display.variable} ${label.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld(sum ? String(sum.rating) : SITE.rating, sum ? sum.reviewsCount : SITE.reviews)) }} />
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
