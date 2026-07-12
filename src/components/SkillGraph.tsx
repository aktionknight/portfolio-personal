"use client";
import { useRef, useEffect, useState, useCallback } from "react";

// ── Data types ──────────────────────────────────────────────────────────────
interface SkillNode {
  id: string;
  label: string;
  group: string; // for color coding
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  targetX?: number;
  targetY?: number;
}

interface SkillEdge {
  source: string;
  target: string;
}

interface SkillGraphData {
  nodes: SkillNode[];
  edges: SkillEdge[];
}

// ── Skill data ──────────────────────────────────────────────────────────────
const SDE_SKILLS: { label: string; group: string }[] = [
  // Core / Center
  { label: "Next.js", group: "framework" },
  { label: "React", group: "framework" },
  { label: "TypeScript", group: "language" },
  // Backend
  { label: "Express", group: "backend" },
  { label: "FastAPI", group: "backend" },
  { label: "Node.js", group: "backend" },
  { label: "PostgreSQL", group: "database" },
  { label: "MongoDB", group: "database" },
  { label: "Redis", group: "database" },
  // Languages
  { label: "OOP", group: "language" },
  { label: "DSA", group: "language" },
  { label: "C++", group: "language" },
  { label: "Python", group: "language" },
  { label: "JavaScript", group: "language" },
  // Infra / DevOps
  { label: "Docker", group: "devops" },
  { label: "Git", group: "devops" },
  { label: "AWS", group: "devops" },
  // Frontend
  { label: "Tailwind", group: "frontend" },
  { label: "HTML/CSS", group: "frontend" },
];

const SDE_EDGES: [string, string][] = [
  ["DSA", "C++"],
  ["DSA", "OOP"],
  ["React", "Next.js"],
  ["React", "TypeScript"],
  ["React", "Tailwind"],
  ["React", "HTML/CSS"],
  ["Next.js", "TypeScript"],
  ["Next.js", "Node.js"],
  ["Node.js", "Express"],
  ["Express", "MongoDB"],
  ["Express", "PostgreSQL"],
  ["FastAPI", "Python"],
  ["FastAPI", "PostgreSQL"],
  ["FastAPI", "Redis"],
  ["TypeScript", "JavaScript"],
  ["JavaScript", "Node.js"],
  ["Docker", "AWS"],
  ["Docker", "Node.js"],
  ["Git", "Docker"],
  ["MongoDB", "Redis"],
  ["Tailwind", "HTML/CSS"],
  ["PostgreSQL", "Redis"],
  ["AWS", "PostgreSQL"],
];

const ML_SKILLS: { label: string; group: string }[] = [
  // Core
  { label: "PyTorch", group: "framework" },
  { label: "TensorFlow", group: "framework" },
  { label: "Python", group: "language" },
  { label: "RAPIDS", group: "language" },
  // NLP / LLM
  { label: "HuggingFace", group: "nlp" },
  { label: "LangChain", group: "nlp" },
  { label: "Transformers", group: "nlp" },
  { label: "LLMs", group: "nlp" },
  // Computer Vision
  { label: "OpenCV", group: "cv" },
  { label: "YOLO", group: "cv" },
  // Data
  { label: "Pandas", group: "data" },
  { label: "NumPy", group: "data" },
  { label: "Scikit-learn", group: "data" },
  { label: "Matplotlib", group: "data" },
  { label: "ChromaDB", group: "data" },
  // Infra

  { label: "Docker", group: "infra" },
  { label: "FastAPI", group: "infra" },
  { label: "LangGraph", group: "infra" }

];

const ML_EDGES: [string, string][] = [
  ["Python", "PyTorch"],
  ["Python", "TensorFlow"],
  ["Python", "Pandas"],
  ["Python", "NumPy"],
  ["PyTorch", "Transformers"],
  ["PyTorch", "CUDA"],
  ["PyTorch", "YOLO"],
  ["TensorFlow", "Scikit-learn"],
  ["TensorFlow", "CUDA"],
  ["HuggingFace", "Transformers"],
  ["HuggingFace", "LLMs"],
  ["LangChain", "LLMs"],
  ["LangChain", "FastAPI"],
  ["Transformers", "LLMs"],
  ["OpenCV", "YOLO"],
  ["OpenCV", "NumPy"],
  ["Pandas", "NumPy"],
  ["Pandas", "Matplotlib"],
  ["Scikit-learn", "Pandas"],
  ["Scikit-learn", "NumPy"],
  ["Docker", "FastAPI"],
  ["Docker", "MLflow"],
  ["MLflow", "PyTorch"],
  ["CUDA", "NumPy"],
  ["RAPIDS", "NumPy"],
  ["RAPIDS", "Scikit-learn"],
  ["LangGraph", "ChromaDB"],
  ["LangGraph", "LLMs"]
];

// ── Color palette per group ─────────────────────────────────────────────────
const GROUP_COLORS: Record<string, { fill: string; stroke: string; text: string }> = {
  framework: { fill: "rgba(239, 68, 68, 0.15)", stroke: "#ef4444", text: "#fca5a5" },
  language: { fill: "rgba(251, 146, 60, 0.15)", stroke: "#fb923c", text: "#fdba74" },
  backend: { fill: "rgba(168, 85, 247, 0.15)", stroke: "#a855f7", text: "#c4b5fd" },
  database: { fill: "rgba(34, 211, 238, 0.15)", stroke: "#22d3ee", text: "#67e8f9" },
  devops: { fill: "rgba(74, 222, 128, 0.15)", stroke: "#4ade80", text: "#86efac" },
  frontend: { fill: "rgba(251, 191, 36, 0.15)", stroke: "#fbbf24", text: "#fde68a" },
  nlp: { fill: "rgba(129, 140, 248, 0.15)", stroke: "#818cf8", text: "#a5b4fc" },
  cv: { fill: "rgba(248, 113, 113, 0.15)", stroke: "#f87171", text: "#fca5a5" },
  data: { fill: "rgba(52, 211, 153, 0.15)", stroke: "#34d399", text: "#6ee7b7" },
  infra: { fill: "rgba(251, 146, 60, 0.15)", stroke: "#fb923c", text: "#fdba74" },
};

const DEFAULT_COLORS = { fill: "rgba(156,163,175,0.15)", stroke: "#9ca3af", text: "#d1d5db" };

// ── Build graph from raw data ───────────────────────────────────────────────
function buildGraph(
  skills: { label: string; group: string }[],
  rawEdges: [string, string][],
  width: number,
  height: number
): SkillGraphData {
  const cx = width / 2;
  const cy = height / 2;
  const nodes: SkillNode[] = skills.map((s, i) => {
    const angle = (2 * Math.PI * i) / skills.length;
    const r = Math.min(width, height) * 0.32;
    return {
      id: s.label,
      label: s.label,
      group: s.group,
      x: cx + r * Math.cos(angle) + (Math.random() - 0.5) * 40,
      y: cy + r * Math.sin(angle) + (Math.random() - 0.5) * 40,
      vx: 0,
      vy: 0,
      radius: s.label.length > 10 ? 42 : 36,
    };
  });

  const nodeIds = new Set(nodes.map((n) => n.id));
  const edges: SkillEdge[] = rawEdges
    .filter(([a, b]) => nodeIds.has(a) && nodeIds.has(b))
    .map(([a, b]) => ({ source: a, target: b }));

  return { nodes, edges };
}

// ── Component ───────────────────────────────────────────────────────────────
export default function SkillGraph({ mode }: { mode: "sde" | "ml" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const graphRef = useRef<SkillGraphData | null>(null);
  const animFrameRef = useRef<number>(0);
  const hoveredRef = useRef<string | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: -999, y: -999 });
  const [dimensions, setDimensions] = useState<{ w: number; h: number }>({ w: 800, h: 520 });
  const containerRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef(mode);

  // Responsive sizing
  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ w: rect.width, h: Math.max(420, Math.min(rect.width * 0.65, 580)) });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Rebuild graph when mode or dimensions change
  useEffect(() => {
    const skills = mode === "sde" ? SDE_SKILLS : ML_SKILLS;
    const edges = mode === "sde" ? SDE_EDGES : ML_EDGES;
    graphRef.current = buildGraph(skills, edges, dimensions.w, dimensions.h);
    prevModeRef.current = mode;
  }, [mode, dimensions]);

  // Mouse tracking
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, []);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -999, y: -999 };
    hoveredRef.current = null;
  }, []);

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.w * dpr;
    canvas.height = dimensions.h * dpr;
    ctx.scale(dpr, dpr);

    let running = true;

    const tick = () => {
      if (!running) return;
      const graph = graphRef.current;
      if (!graph) {
        animFrameRef.current = requestAnimationFrame(tick);
        return;
      }

      const { nodes, edges } = graph;
      const W = dimensions.w;
      const H = dimensions.h;

      // ─ Physics simulation ─────────────────────────────────────────
      const REPULSION = 6000;
      const ATTRACTION = 0.005;
      const IDEAL_LEN = 120;
      const DAMPING = 0.88;
      const CENTER_PULL = 0.002;
      const cx = W / 2;
      const cy = H / 2;

      // Repulsion between all nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = REPULSION / (dist * dist);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          nodes[i].vx += fx;
          nodes[i].vy += fy;
          nodes[j].vx -= fx;
          nodes[j].vy -= fy;
        }
      }

      // Attraction along edges
      const nodeMap = new Map(nodes.map((n) => [n.id, n]));
      for (const edge of edges) {
        const a = nodeMap.get(edge.source);
        const b = nodeMap.get(edge.target);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = ATTRACTION * (dist - IDEAL_LEN);
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      }

      // Center pull & integrate
      for (const node of nodes) {
        node.vx += (cx - node.x) * CENTER_PULL;
        node.vy += (cy - node.y) * CENTER_PULL;
        node.vx *= DAMPING;
        node.vy *= DAMPING;
        node.x += node.vx;
        node.y += node.vy;
        // Keep within bounds
        const pad = node.radius + 4;
        node.x = Math.max(pad, Math.min(W - pad, node.x));
        node.y = Math.max(pad, Math.min(H - pad, node.y));
      }

      // ─ Hit test for hover ─────────────────────────────────────────
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      hoveredRef.current = null;
      for (const node of nodes) {
        const dx = mx - node.x;
        const dy = my - node.y;
        if (dx * dx + dy * dy < (node.radius + 6) * (node.radius + 6)) {
          hoveredRef.current = node.id;
          break;
        }
      }

      // ─ Determine connected set for hover highlighting ─────────────
      const connectedSet = new Set<string>();
      const hovered = hoveredRef.current;
      if (hovered) {
        connectedSet.add(hovered);
        for (const edge of edges) {
          if (edge.source === hovered) connectedSet.add(edge.target);
          if (edge.target === hovered) connectedSet.add(edge.source);
        }
      }

      // ─ Draw ────────────────────────────────────────────────────────
      ctx.clearRect(0, 0, W, H);

      // Edges
      for (const edge of edges) {
        const a = nodeMap.get(edge.source);
        const b = nodeMap.get(edge.target);
        if (!a || !b) continue;

        const isHighlighted = hovered && connectedSet.has(edge.source) && connectedSet.has(edge.target);
        const isDimmed = hovered && !isHighlighted;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        if (isDimmed) {
          ctx.strokeStyle = "rgba(255,255,255,0.03)";
          ctx.lineWidth = 0.5;
        } else if (isHighlighted) {
          ctx.strokeStyle = "rgba(239, 68, 68, 0.6)";
          ctx.lineWidth = 2;
        } else {
          ctx.strokeStyle = "rgba(255,255,255,0.08)";
          ctx.lineWidth = 1;
        }
        ctx.stroke();
      }

      // Nodes
      for (const node of nodes) {
        const colors = GROUP_COLORS[node.group] || DEFAULT_COLORS;
        const isHovered = hoveredRef.current === node.id;
        const isConnected = hovered && connectedSet.has(node.id);
        const isDimmed = hovered && !isConnected;

        const r = isHovered ? node.radius + 4 : node.radius;

        // Glow for hovered
        if (isHovered) {
          ctx.save();
          ctx.shadowColor = colors.stroke;
          ctx.shadowBlur = 24;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 2, 0, Math.PI * 2);
          ctx.fillStyle = colors.fill;
          ctx.fill();
          ctx.restore();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isDimmed ? "rgba(30,30,30,0.5)" : colors.fill;
        ctx.fill();

        // Border
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = isDimmed ? "rgba(255,255,255,0.05)" : isHovered ? colors.stroke : `${colors.stroke}88`;
        ctx.lineWidth = isHovered ? 2.5 : 1.5;
        // Dashed border for terminal feel
        if (!isHovered) {
          ctx.setLineDash([4, 3]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Label
        const fontSize = isHovered ? 13 : 11;
        ctx.font = `${fontSize}px "Geist Mono", "Fira Code", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isDimmed ? "rgba(255,255,255,0.1)" : isHovered ? "#ffffff" : colors.text;
        ctx.fillText(node.label, node.x, node.y);
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [dimensions]);

  return (
    <div ref={containerRef} className="skills-graph-container">
      <canvas
        ref={canvasRef}
        style={{ width: dimensions.w, height: dimensions.h, cursor: hoveredRef.current ? "pointer" : "default" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
    </div>
  );
}
