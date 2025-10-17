import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import BgGifWrapper from "./BgGifWrapper";
import ClientNavBar from "./ClientNavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Portfolio - Your Name",
  description: "Welcome to my portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: "100vh" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          height: "100vh",
        }}
      >
        {/* Background GIF above gradient */}
        <BgGifWrapper />

        {/* Navigation (Client Component) */}
        <ClientNavBar />

        {/* Main Content */}
        <main>{children}</main>
      </body>
    </html>
  );
}
