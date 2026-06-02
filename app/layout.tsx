import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rachel Feldman — Growth, Pricing & AI",
  description:
    "Growth and Pricing operator with 8+ years in B2B SaaS and consumer subscriptions. Available for consulting and senior roles.",
  metadataBase: new URL("https://rachelmfeldman.com"),
  authors: [{ name: "Rachel Feldman", url: "https://rachelmfeldman.com" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://rachelmfeldman.com" },
  openGraph: {
    title: "Rachel Feldman — Growth, Pricing & AI",
    description:
      "Growth and Pricing operator with 8+ years in B2B SaaS and consumer subscriptions. Available for consulting and senior roles.",
    url: "https://rachelmfeldman.com",
    siteName: "Rachel Feldman",
    locale: "en_GB",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rachel Feldman — Growth, Pricing & AI consultant",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rachel Feldman — Growth, Pricing & AI",
    description:
      "Growth and Pricing operator with 8+ years in B2B SaaS and consumer subscriptions. Available for consulting and senior roles.",
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rachel Feldman",
  url: "https://rachelmfeldman.com",
  email: "hello@rachelmfeldman.com",
  jobTitle: "Growth, Pricing & AI Consultant",
  description:
    "Growth and Pricing operator with 8+ years in B2B SaaS and consumer subscriptions.",
  sameAs: ["https://www.linkedin.com/in/rachelmfeldman/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Mono:wght@300;400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
