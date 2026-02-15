import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Inverters & UPS – Premium Backup Power Solutions Nigeria",
    template: "%s | Inverters & UPS Nigeria",
  },
  description:
    "Lagos-based supplier of inverters, UPS systems, deep-cycle batteries, and solar-compatible backup solutions. Nationwide delivery, installation, and support.",
  keywords: [
    "inverters Nigeria",
    "UPS systems Lagos",
    "solar batteries Nigeria",
    "backup power solutions",
    "inverter installation",
    "UPS for home",
    "business backup power",
    "solar compatible inverters",
    "deep cycle batteries",
    "PowerGrid Nigeria",
  ],
  authors: [{ name: "Inverters & UPS", url: "https://invertersandups.vercel.app" }],
  creator: "Inverters & UPS",
  publisher: "Inverters & UPS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://invertersandups.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Inverters & UPS – Premium Backup Power Solutions Nigeria",
    description:
      "Lagos-based supplier of inverters, UPS systems, batteries & solar-compatible systems. Nationwide delivery & installation.",
    url: "https://invertersandups.vercel.app",
    siteName: "Inverters & UPS Nigeria",
    images: [
      {
        url: "/images/hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Inverters & UPS – Premium Backup Power Solutions",
      },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inverters & UPS – Premium Backup Power Solutions Nigeria",
    description:
      "Lagos-based supplier of inverters, UPS systems, batteries & solar-compatible systems. Nationwide delivery & installation.",
    images: ["/images/hero.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  // verification: {
  //     google: "your-google-verification-code",
  // },
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-NG" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0f" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#00aaff" />
        <meta name="msapplication-TileColor" content="#0a0a0f" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}