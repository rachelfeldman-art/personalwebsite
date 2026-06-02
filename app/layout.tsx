import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rachel Feldman — Growth, Pricing & AI",
  description:
    "Growth and Pricing operator with 8+ years in B2B SaaS and consumer subscriptions. Available for consulting and senior roles.",
  metadataBase: new URL("https://rachelmfeldman.com"),
  openGraph: {
    title: "Rachel Feldman",
    description:
      "Growth and Pricing operator with 8+ years in B2B SaaS and consumer subscriptions.",
    url: "https://rachelmfeldman.com",
    siteName: "Rachel Feldman",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rachel Feldman — Growth, Pricing & AI",
    images: ["/og-image.jpg"],
  },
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
      </head>
      <body>{children}</body>
    </html>
  );
}
