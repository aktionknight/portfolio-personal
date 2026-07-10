import type { Metadata } from "next";
import { Geist, Geist_Mono, VT323 } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const vt323 = VT323({
  weight: "400",
  variable: "--font-vt323",
  subsets: ["latin"],
});

import SmoothScroll from "@/helpers/SmoothScroll";

export const metadata: Metadata = {
  title: "Premium Portfolio",
  description: "A stunning personal portfolio showcasing my best work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${vt323.variable} font-sans`}>
        <SmoothScroll>
          <div className="noise"></div>
          <div className="scanlines"></div>
          <nav className="nav">
            <div className="container nav-container">
              <a href="/" className="logo">Aktion.</a>
              <div className="nav-links">
                <a href="#about" className="nav-link">About</a>
                <a href="#projects" className="nav-link">Projects</a>
                <a href="#contact" className="nav-link">Contact</a>
              </div>
            </div>
          </nav>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
