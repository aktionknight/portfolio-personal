"use client";
import { useState, useEffect, useRef } from "react";

const sdeProjects = [
  { title: "SeeVee", desc: "A demo SaaS product. Generate Leads for your query, tailor cold emails, customise your resume based on the Job Description and Automate Cold-Mailing. /Live-Soon/", techStack: ["Next.js", "FastAPI", "TailwindCSS", "PostGres", "Redis", "Gemini-2.5", "Apify-MCP"], url: "https://github.com/aktionknight/SeeVee-v2" },
  { title: "GigDAG", desc: "A blockchain enabled Freelancing Contract Platform MVP, supporting blockDAG based transactions and escrow payments, AI summarization and Assisted Contract Generation, and MetaMask integration. ", techStack: ["JavaScript", "Node.js", "MongoDB", "MetaMask", "Solidity", "Express"], url: "https://gigdag-main.onrender.com/" },
  { title: "Adobe PDF intelligence", desc: "A full web-app interface for Adobe-India-Hackathon Finals, supporting PDF chunking, contextual and semantic search through PDF corpus, displayed using Adobe's PDF embed API. AI based Podcast and insight generation using Azure TTS and Gemini 2.5, Top 100.250k+. Fully dockerized for submission", techStack: ["JavaScript", "Azure TTS", "Gemini-2.5", "Adobe-PDF-embed", "FastAPI", "Transformers(mini2.5)"], url: "https://github.com/aktionknight/Adobe-submission" },
  { title: "Bbarn-Site", desc: "Landing page for my Creative Agency, Fully interactive with 3D models and optimized rendering. Built on AstroJS, with react-three-fiber and framer-motion. /Live-Soon/", techStack: ["AstroJS", "React", "Three-Fiber", "TailwindCSS"], url: "#" }
];

const mlProjects = [
  {
    title: "DualToken-SLM",
    desc: "An AI-powered real-time multilingual speech translation system that enables seamless two-way conversations using speech recognition, translation models, and low-latency voice synthesis.",
    techStack: [
      "Python",
      "TensorFlow",
      "Phi3.5-mini",
      "MiniLM"
    ],
    url: "https://github.com/Sanoja1606/DualToken_SpeechLM/tree/master"
  },
  {
    title: "Local Memory Store",
    desc: "(in-progress) A persistent AI memory system that combines vector search, knowledge graphs, and event storage to provide long-term contextual memory for autonomous AI agents and coding assistants.",
    techStack: [
      "FastAPI",
      "Qdrant",
      "Neo4j",
      "SQLite",
      "Sentence Transformers",
      "Python"
    ],
    url: "#"
  },
  {
    title: "Landslide Detection with Satellite Imagery",
    desc: "An AI-powered disaster monitoring system that analyzes satellite imagery and geospatial data to detect landslide-prone regions using computer vision, remote sensing, and machine learning.",
    techStack: [
      "Python",
      "PyTorch",
      "OpenCV",
      "ResNet50",
      "Computer Vision",
      "GIS"
    ],
    url: "https://github.com/aktionknight/LandSlide-Pred"
  },
  {
    title: "Adobe AI PDF Reader",
    desc: "An intelligent PDF understanding platform developed for the Adobe India Hackathon Finalist round, enabling semantic document search, contextual retrieval, and AI-powered document comprehension.",
    techStack: [
      "FastAPI",
      "JavaScript",
      "Python",
      "TransFormers",
      "Gemini 2.5",
      "Embeddings",
      "NLP"
    ],
    url: "https://github.com/aktionknight/Adobe-submission"
  }
];

export default function Projects() {
  const [mode, setMode] = useState<"sde" | "ml">("sde");
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const [hoveredProject, setHoveredProject] = useState<string[] | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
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

  const displayedProjects = mode === "sde" ? sdeProjects : mlProjects;

  return (
    <section id="projects" className="container" ref={containerRef}>
      <h2 className="dithered-text" style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '2rem', marginTop: '10vh' }}>./Projects</h2>

      <div className="terminal-card skills-card relative mb-8">
        <span className="terminal-card-corner-top-right">+</span>
        <span className="terminal-card-corner-bottom-left">+</span>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between relative">
          <div className="flex flex-col gap-2 font-mono text-sm tracking-wider flex-1">
            <div
              className={`cursor-pointer transition-colors flex items-center gap-2 ${mode === "sde" ? "text-red-500" : "text-gray-500 hover:text-gray-400"}`}
              onClick={() => setMode("sde")}
            >
              <span className="w-4 text-right">{mode === "sde" ? <span className="animate-pulse">{'>'}</span> : " "}</span>
              <span>$ ls ./projects/software-development</span>
            </div>
            <div
              className={`cursor-pointer transition-colors flex items-center gap-2 ${mode === "ml" ? "text-red-500" : "text-gray-500 hover:text-gray-400"}`}
              onClick={() => setMode("ml")}
            >
              <span className="w-4 text-right">{mode === "ml" ? <span className="animate-pulse">{'>'}</span> : " "}</span>
              <span>$ ls ./projects/machine-learning</span>
            </div>
          </div>
          <span className="skills-card-status absolute right-0 top-0 md:relative flex items-center gap-2">
            <span className="status-dot" style={{ width: '8px', height: '8px', backgroundColor: '#22c55e', borderRadius: '50%', display: 'inline-block' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#6b7280' }}>live</span>
          </span>
        </div>
      </div>

      <div className="projects-grid relative">
        {displayedProjects.map((proj, idx) => (
          <div
            key={idx}
            className="terminal-card project-card"
            onMouseEnter={() => setHoveredProject(proj.techStack)}
            onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <span className="terminal-card-corner-top-right">+</span>
            <span className="terminal-card-corner-bottom-left">+</span>
            <h3 className="project-title">{proj.title}</h3>
            <p className="project-desc">{proj.desc}</p>
            <a href={proj.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', marginTop: 'auto', fontWeight: 600 }}>Explore &rarr;</a>
          </div>
        ))}
      </div>

      {/* Tech Stack Tooltip */}
      {hoveredProject && (
        <div
          key={hoveredProject.join('-')}
          className="fixed pointer-events-none z-50 tech-stack-tooltip"
          style={{
            left: cursorPos.x + 15,
            top: cursorPos.y + 15
          }}
        >
          <div className="flex gap-2 flex-wrap max-w-[200px]">
            {hoveredProject.map((tech, i) => (
              <span key={i} className="text-xs font-mono bg-red-900/40 text-red-400 px-2 py-1 border border-red-500/30 rounded-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
