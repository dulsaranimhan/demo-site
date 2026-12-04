import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Thambarawila - A Night of Sri Lankan Music",
  description:
    "Thambarawila is a live concert of Sri Lankan music — violin, flowing melodies and lotus-lit stage artistry.",
  keywords: ["Thambarawila", "Sri Lanka", "live concert", "violin", "Sri Lankan music"],
};

export const viewport: Viewport = {
  themeColor: "#12060b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
