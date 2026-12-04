import type { Metadata, Viewport } from "next";
import { Raleway, Montserrat, Cormorant_Garamond, Noto_Serif_Sinhala } from "next/font/google";
import Chrome from "@/components/Chrome";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-num",
  weight: ["400", "500", "600", "700"],
});

const sinhala = Noto_Serif_Sinhala({
  subsets: ["sinhala"],
  variable: "--font-sinhala",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Thambarawila - A Night of Sri Lankan Music",
  description:
    "Thambarawila is a live concert of Sri Lankan music — violin, flowing melodies and lotus-lit stage artistry.",
  openGraph: {
    title: "Thambarawila - A Night of Sri Lankan Music",
    description: "Violin, lotus and island melodies live on stage.",
    type: "website",
  },
  keywords: ["Thambarawila", "Sri Lanka", "live concert", "violin", "Sri Lankan music"],
};

export const viewport: Viewport = {
  themeColor: "#05070f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${raleway.variable} ${montserrat.variable} ${cormorant.variable} ${sinhala.variable}`}>
      <body>
        <Chrome />
        {children}
      </body>
    </html>
  );
}
