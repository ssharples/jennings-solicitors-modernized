import type { Metadata } from "next";
import { Open_Sans, STIX_Two_Text } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const stixTwoText = STIX_Two_Text({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jennings Solicitors | Milton Keynes Family Law & Legal Services",
    template: "%s | Jennings Solicitors",
  },
  description:
    "Expert legal advice in Milton Keynes. Family law, wills & probate, conveyancing, personal injury & employment law solicitors. Professional, confidential service.",
  keywords: [
    "solicitors Milton Keynes",
    "family law Milton Keynes",
    "divorce solicitor",
    "wills and probate",
    "conveyancing",
    "personal injury solicitor",
    "employment law",
  ],
  authors: [{ name: "Jennings Solicitors" }],
  creator: "Jennings Solicitors",
  publisher: "Jennings Solicitors",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.jenningssolicitors.com",
    siteName: "Jennings Solicitors",
    title: "Jennings Solicitors | Milton Keynes Legal Services",
    description:
      "Expert legal advice in Milton Keynes. Family law, wills & probate, conveyancing, personal injury & employment law.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jennings Solicitors | Milton Keynes Legal Services",
    description:
      "Expert legal advice in Milton Keynes. Family law, wills & probate, conveyancing, personal injury & employment law.",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${openSans.variable} ${stixTwoText.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
