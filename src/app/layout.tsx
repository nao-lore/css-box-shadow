import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CSS Box Shadow Generator - Create Shadows Visually | css-box-shadow",
  description:
    "Free online CSS box-shadow generator with live preview. Create, customize, and copy beautiful box shadows with multiple layers, presets, and full control over offsets, blur, spread, color, and opacity.",
  keywords: [
    "css box shadow generator",
    "box shadow css",
    "shadow generator",
    "css shadow tool",
    "box-shadow preview",
    "multiple box shadows",
    "css design tool",
  ],
  openGraph: {
    title: "CSS Box Shadow Generator - Create Shadows Visually",
    description:
      "Free online tool to create CSS box-shadow with live preview. Multiple layers, presets, and one-click copy.",
    type: "website",
    url: "https://css-box-shadow.vercel.app",
    siteName: "CSS Box Shadow Generator",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSS Box Shadow Generator - Create Shadows Visually",
    description:
      "Free online tool to create CSS box-shadow with live preview. Multiple layers, presets, and one-click copy.",
  },
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
  alternates: {
    canonical: "https://css-box-shadow.vercel.app",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "CSS Box Shadow Generator",
  url: "https://css-box-shadow.vercel.app",
  description:
    "Free online CSS box-shadow generator with live preview. Create, customize, and copy beautiful box shadows.",
  applicationCategory: "DesignApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
