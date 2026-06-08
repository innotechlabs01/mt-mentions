import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mtwhitelabelllc.com"),
  title: {
    default: "MT Whitelabel LLC | Nutraceutical Manufacturing Partner",
    template: "%s | MT Whitelabel LLC"
  },
  description:
    "End-to-end nutraceutical manufacturing, formulation, sourcing, supply chain and retail-ready packaging for health and wellness brands.",
  keywords: [
    "nutraceutical manufacturing",
    "contract manufacturing",
    "private label supplements",
    "white label manufacturing",
    "stick pack manufacturing",
    "tablet manufacturing",
    "capsule filling",
    "blister packaging",
    "POS packaging",
    "supplement manufacturing"
  ],
  openGraph: {
    title: "MT Whitelabel LLC | Nutraceutical Manufacturing Partner",
    description:
      "Turnkey sourcing, formulation, manufacturing and packaging for health and wellness brands.",
    type: "website",
    url: "https://mtwhitelabelllc.com",
    siteName: "MT Whitelabel LLC",
    images: ["/mt-whitelabel-reference.jpeg"]
  },
  alternates: {
    canonical: "https://mtwhitelabelllc.com"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
