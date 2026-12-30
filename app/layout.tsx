import type { Metadata, Viewport } from "next";
import { DM_Mono, Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-manrope",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-mono",
});

const siteUrl = "https://www.michaeljcardillo.com";

export const metadata: Metadata = {
  title: "Michael Cardillo - Software Engineer",
  description:
    "Portfolio of Michael Cardillo, a Senior Software Engineer based in the Washington, D.C. area.",
  icons: {
    icon: "/images/favicon.png",
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Michael Cardillo - Software Engineer",
    description:
      "Portfolio of Michael Cardillo, a Senior Software Engineer based in the Washington, D.C. area.",
    url: siteUrl,
    siteName: "Michael Cardillo",
    type: "website",
    images: [
      {
        url: "/images/halfdome.jpg",
        width: 1600,
        height: 1200,
        alt: "Half Dome, Yosemite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Michael Cardillo - Software Engineer",
    description:
      "Portfolio of Michael Cardillo, a Senior Software Engineer based in the Washington, D.C. area.",
    images: ["/images/halfdome.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1119",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Michael Cardillo",
    jobTitle: "Senior Software Engineer",
    url: siteUrl,
    sameAs: [
      "https://www.linkedin.com/in/mcardillo55",
      "https://github.com/mcardillo55",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Washington",
      addressRegion: "DC",
      addressCountry: "US",
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
