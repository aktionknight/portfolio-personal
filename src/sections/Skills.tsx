"use client";
import { useState, useEffect, useRef } from "react";
import SkillGraph from "@/components/SkillGraph";

export default function Skills() {
  const [mode, setMode] = useState<"sde" | "ml">("sde");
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
        setMode((prev) => (prev === "sde" ? "ml" : "sde"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView]);

  return (
    <section id="skills" className="container skills-section" ref={containerRef}>
      {/* Section title */}
      <h2
        className="dithered-text"
        style={{ fontSize: "2.5rem", fontWeight: 700, marginBottom: "2rem" }}
      >
        ./Skills
      </h2>

      {/* Graph */}
      <div className="terminal-card skills-card relative">
        <span className="terminal-card-corner-top-right">+</span>
        <span className="terminal-card-corner-bottom-left">+</span>

        <div className="skills-card-header flex-col md:flex-row items-start md:items-center relative">
          <div className="flex flex-col gap-2 font-mono text-sm tracking-wider w-full mb-2 md:mb-0">
            <div 
              className={`cursor-pointer transition-colors flex items-center gap-2 ${mode === "sde" ? "text-red-500" : "text-gray-500 hover:text-gray-400"}`}
              onClick={() => setMode("sde")}
            >
              <span className="w-4 text-right">{mode === "sde" ? <span className="animate-pulse">{'>'}</span> : " "}</span>
              <span>$ tree --skills development --graph</span>
            </div>
            <div 
              className={`cursor-pointer transition-colors flex items-center gap-2 ${mode === "ml" ? "text-red-500" : "text-gray-500 hover:text-gray-400"}`}
              onClick={() => setMode("ml")}
            >
              <span className="w-4 text-right">{mode === "ml" ? <span className="animate-pulse">{'>'}</span> : " "}</span>
              <span>$ tree --skills ai-ml --graph</span>
            </div>
          </div>
          <span className="skills-card-status absolute right-0 top-0 md:relative">
            <span className="status-dot" />
            live
          </span>
        </div>

        <SkillGraph mode={mode} />

        <div className="skills-card-footer">
          <span>hover to explore connections</span>
          <span>{mode === "sde" ? "17" : "17"} nodes · {mode === "sde" ? "22" : "24"} edges</span>
        </div>
      </div>
    </section>
  );
}
