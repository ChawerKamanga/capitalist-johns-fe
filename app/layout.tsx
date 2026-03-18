import type { Metadata } from "next";
import { Geist, Geist_Mono, Besley, Inter, DM_Sans, Alegreya_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const besley = Besley({
  variable: "--font-besley",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-brand",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const alegreyaSans = Alegreya_Sans({
  variable: "--font-alegreya-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Capitalist Johns | Design. Fund. Scale.",
  description: "We help startups, SMEs, and mission-driven organizations across Sub-Saharan Africa design impactful business models, raise capital, and scale with purpose.",
  keywords: [
    "startup funding",
    "business development",
    "Sub-Saharan Africa",
    "venture capital",
    "business scaling",
    "entrepreneurship",
    "business consulting",
    "impact investing"
  ],
  authors: [{ name: "Capitalist Johns" }],
  creator: "Capitalist Johns",
  publisher: "Capitalist Johns",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://capitalistjohns.com"),
  alternates: {
    canonical: "/",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: "#023B55",
  openGraph: {
    title: "Capitalist Johns | Design. Fund. Scale.",
    description: "We help startups, SMEs, and mission-driven organizations across Sub-Saharan Africa design impactful business models, raise capital, and scale with purpose.",
    url: "https://capitalistjohns.com",
    siteName: "Capitalist Johns",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Capitalist Johns Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Capitalist Johns | Design. Fund. Scale.",
    description: "We help startups, SMEs, and mission-driven organizations across Sub-Saharan Africa design impactful business models, raise capital, and scale with purpose.",
    images: ["/logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/logo.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${besley.variable} ${inter.variable} ${dmSans.variable} ${alegreyaSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
