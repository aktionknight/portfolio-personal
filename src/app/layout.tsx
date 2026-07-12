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
  title: "AAKRIT : PORTFOLIO",
  description: "A Personal Terminal-interface inspired portfolio for SDE/ML.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${vt323.variable} ${geistSans.variable} ${geistMono.variable}  font-sans`}>
        <SmoothScroll>
          <div className="noise"></div>
          <div className="scanlines"></div>
          <nav className="fixed top-0 w-full z-[100] bg-[#111] border-b border-gray-800/50 backdrop-blur-sm">
            <div className="relative flex items-center justify-between px-6 py-4 w-full">

              {/* Left: Window Controls */}
              <div className="flex gap-2.5 shrink-0 z-10 pl-2" style={{ marginLeft: '10px' }}>
                <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 border border-red-600"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 border border-yellow-600"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 border border-green-600"></div>
              </div>

              {/* Center: Terminal Logo Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <a href="/" className="text-2xl text-gray-400 tracking-wider hover:text-gray-300 transition-colors pointer-events-auto" style={{ fontFamily: 'var(--font-vt323)' }}>
                  aakrit@portfolio ~ cmd/
                </a>
              </div>

              {/* Right: Navigation Links */}
              <div className="flex items-center gap-6 z-10">
                <div className="hidden md:flex gap-6">
                  <a href="#about" className="text-sm text-gray-500 font-mono tracking-wider hover:text-gray-300 transition-colors">./about</a>
                  <a href="#skills" className="text-sm text-gray-500 font-mono tracking-wider hover:text-gray-300 transition-colors">./skills</a>
                  <a href="#projects" className="text-sm text-gray-500 font-mono tracking-wider hover:text-gray-300 transition-colors">./projects</a>
                  <a href="#contact" className="text-sm text-gray-500 font-mono tracking-wider hover:text-gray-300 transition-colors">./contact</a>
                </div>
              </div>

            </div>
          </nav>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
