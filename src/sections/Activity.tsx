"use client";
import { useState, useEffect, useRef } from "react";
import ActivityGraphs from "@/components/ActivityGraphs";

export default function Activity() {
  const [mode, setMode] = useState<"leetcode" | "github">("leetcode");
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
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setMode((prev) => (prev === "leetcode" ? "github" : "leetcode"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView]);

  return (
    <section id="activity" className="container activity-section" style={{ marginTop: "10vh" }} ref={containerRef}>
      {/* Section title */}
      <h2
        className="dithered-text"
        style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "2rem" }}
      >
        ./Activity
      </h2>

      <ActivityGraphs mode={mode} setMode={setMode} />
    </section>
  );
}
