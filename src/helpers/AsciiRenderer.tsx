"use client";
import React, { useState, useEffect, useRef } from "react";

export default function AsciiRenderer({ text = "" }: { text?: string }) {
  const [displayedText, setDisplayedText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    if (!text) {
      setDisplayedText(""); // empty string right now
      return;
    }

    let currentIndex = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, currentIndex));
      currentIndex += 65; // Fast typing speed
      if (currentIndex > text.length) {
        setDisplayedText(text);
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [isVisible, text]);

  return (
    <pre
      ref={containerRef}
      className="text-gray-500"
      style={{
        fontFamily: 'monospace',
        fontVariantLigatures: 'none',
        fontSize: '4.5px',
        lineHeight: '1.2',
        letterSpacing: '0px',
        whiteSpace: 'pre',
        transformOrigin: 'left center'
      }}
    >
      {displayedText}
    </pre>
  );
}
