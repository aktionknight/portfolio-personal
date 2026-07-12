"use client";
import { useState, useEffect, useRef } from "react";

const menuItems = [
  { label: "linkedin", url: "https://linkedin.com/in/aakrit-sharma" },
  { label: "github", url: "https://github.com/aktionknight" },
  { label: "leetcode", url: "https://leetcode.com/aktionknight" },
  { label: "skills", url: "#skills" },
  { label: "projects", url: "#projects" },
];

export default function AboutMenu() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.5 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % menuItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + menuItems.length) % menuItems.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = menuItems[selectedIndex];
        if (item.url.startsWith("#")) {
          document.querySelector(item.url)?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.open(item.url, "_blank");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView, selectedIndex]);

  return (
    <div
      ref={containerRef}
      className="mt-12 flex flex-col gap-3 text-2xl"
      style={{ fontFamily: 'var(--font-vt323), monospace' }}
    >
      {menuItems.map((item, index) => {
        const isSelected = index === selectedIndex;
        return (
          <div
            key={item.label}
            className={`flex items-center gap-4 cursor-pointer transition-colors ${isSelected ? 'text-red-500' : 'text-gray-500 hover:text-gray-400'}`}
            onMouseEnter={() => setSelectedIndex(index)}
            onClick={() => {
              if (item.url.startsWith("#")) {
                document.querySelector(item.url)?.scrollIntoView({ behavior: "smooth" });
              } else {
                window.open(item.url, "_blank");
              }
            }}
          >
            <span className="w-8 text-right">
              {isSelected ? <span className="animate-pulse">{'>'}</span> : ""}
            </span>
            <span>./{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}
