import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/projects";
import { AppProviders } from "@/components/providers/AppProviders";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },
  description:
    "Portfolio of Akinmusere Ayomide — Senior Graphic Designer, Brand Identity Designer, and Visual Designer in Ibadan, Nigeria. Available for Freelance and Full-time roles.",
  keywords: [
    "Akinmusere Ayomide",
    "Graphic Designer Nigeria",
    "Brand Identity Designer Ibadan",
    "Visual Designer",
    "Logo Design",
    "Social Media Design",
    "Creative Director",
    "Packaging Design",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedinUrl }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description:
      "I build visual identities that people remember. Senior Graphic & Brand Identity Designer based in Ibadan, Nigeria.",
    images: [
      {
        url: "/images/portraits/portrait-headphones-color.jpg",
        width: 1200,
        height: 1500,
        alt: "Akinmusere Ayomide — Graphic & Brand Identity Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description:
      "I build visual identities that people remember. Available for Freelance & Full-time opportunities.",
    images: ["/images/portraits/portrait-headphones-color.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFCF6" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Graphic & Brand Identity Designer",
  url: siteConfig.siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ibadan",
    addressCountry: "NG",
  },
  sameAs: [siteConfig.behanceUrl, siteConfig.linkedinUrl],
  knowsAbout: [
    "Brand Identity",
    "Logo Design",
    "Social Media Design",
    "Print Design",
    "Packaging Design",
    "Creative Direction",
    "Presentation Design",
  ],
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('aa-theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[var(--fg)] selection:text-[var(--bg)]">
        <div className="grain-overlay" aria-hidden="true" />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
