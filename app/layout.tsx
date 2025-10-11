import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const futuraCyrillic = localFont({
  src: [
    {
      path: "../public/fonts/FuturaCyrillicLight.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/FuturaCyrillicBook.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/FuturaCyrillicMedium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/FuturaCyrillicDemi.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/FuturaCyrillicBold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/FuturaCyrillicExtraBold.ttf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/FuturaCyrillicHeavy.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-futura-cyrillic",
});

export const metadata: Metadata = {
  title: "Dolcee & Farniente",
  description: "Dolcee & Farniente",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${futuraCyrillic.variable} antialiased bg-white`}
      >
        {children}
      </body>
    </html>
  );
}
