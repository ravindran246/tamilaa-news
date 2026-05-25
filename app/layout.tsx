import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tamilaa-news.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tamilaa News | தமிழ் செய்திகள்",
    template: "%s | Tamilaa News"
  },
  description:
    "இலங்கை, தமிழகம் மற்றும் உலகத் தமிழர்களுக்கான நவீன தமிழ் செய்தி இணையதளம்.",
  openGraph: {
    title: "Tamilaa News",
    description:
      "இலங்கை, தமிழகம் மற்றும் உலகத் தமிழர்களுக்கான நவீன தமிழ் செய்தி இணையதளம்.",
    url: siteUrl,
    siteName: "Tamilaa News",
    locale: "ta_LK",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Tamilaa News",
    description: "தமிழ் செய்திகளின் தெளிவான குரல்."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ta">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
