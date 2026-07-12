"use client";
import { useEffect, useState, useRef, useCallback } from "react";

// ── Types ───────────────────────────────────────────────────────────────────
interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GitHubData {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface LeetCodeData {
  data?: {
    matchedUser?: {
      userCalendar?: {
        streak: number;
        totalActiveDays: number;
        submissionCalendar: string; // JSON string: { "unix_ts": count }
      };
      submitStatsGlobal?: {
        acSubmissionNum: { difficulty: string; count: number }[];
      };
    };
  };
}

// ── Color palettes ──────────────────────────────────────────────────────────
const GITHUB_COLORS = [
  "rgba(255, 255, 255, 0.04)", // level 0
  "rgba(239, 68, 68, 0.25)",   // level 1
  "rgba(239, 68, 68, 0.45)",   // level 2
  "rgba(239, 68, 68, 0.65)",   // level 3
  "rgba(239, 68, 68, 0.9)",    // level 4
];

const LEETCODE_COLORS = [
  "rgba(255, 255, 255, 0.04)",
  "rgba(251, 146, 60, 0.25)",
  "rgba(251, 146, 60, 0.45)",
  "rgba(251, 146, 60, 0.65)",
  "rgba(251, 146, 60, 0.9)",
];

// ── Helpers ─────────────────────────────────────────────────────────────────
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["", "Mon", "", "Wed", "", "Fri", ""];

function getLevel(count: number): number {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 5) return 3;
  return 4;
}

function filterCurrentYear(contributions: ContributionDay[]): ContributionDay[] {
  const now = new Date();
  const yearAgo = new Date(now);
  yearAgo.setFullYear(yearAgo.getFullYear() - 1);
  return contributions.filter((c) => {
    const d = new Date(c.date);
    return d >= yearAgo && d <= now;
  });
}

function parseLeetCodeCalendar(calendarStr: string): ContributionDay[] {
  try {
    const calendar: Record<string, number> = JSON.parse(calendarStr);
    return Object.entries(calendar).map(([ts, count]) => {
      const d = new Date(Number(ts) * 1000);
      const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      return { date, count, level: getLevel(count) };
    });
  } catch {
    return [];
  }
}

// ── Heatmap Grid Component ──────────────────────────────────────────────────
function HeatmapGrid({
  contributions,
  colors,
  label,
}: {
  contributions: ContributionDay[];
  colors: string[];
  label: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{ text: string; x: number; y: number } | null>(null);

  // Build weeks grid (52-53 weeks, 7 days each)
  const days = filterCurrentYear(contributions);
  const dateMap = new Map(days.map((d) => [d.date, d]));

  // Start from ~1 year ago, aligned to Sunday
  const now = new Date();
  const start = new Date(now);
  start.setFullYear(start.getFullYear() - 1);
  start.setDate(start.getDate() - start.getDay());

  const weeks: (ContributionDay | null)[][] = [];
  const cursor = new Date(start);
  while (cursor <= now) {
    const week: (ContributionDay | null)[] = [];
    for (let d = 0; d < 7; d++) {
      const dateStr = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
      const entry = dateMap.get(dateStr);
      if (cursor <= now) {
        week.push(entry || { date: dateStr, count: 0, level: 0 });
      } else {
        week.push(null);
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
  }

  // Determine month labels
  const monthLabels: { label: string; weekIndex: number }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, wi) => {
    const firstDay = week.find((d) => d !== null);
    if (firstDay) {
      const m = new Date(firstDay.date).getMonth();
      if (m !== lastMonth) {
        monthLabels.push({ label: MONTHS[m], weekIndex: wi });
        lastMonth = m;
      }
    }
  });

  const CELL_SIZE = 13;
  const CELL_GAP = 3;
  const LABEL_WIDTH = 32;

  const handleMouseEnter = useCallback(
    (day: ContributionDay, e: React.MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const d = new Date(day.date);
      const text = `${day.count} ${label} on ${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
      setTooltip({ text, x, y });
    },
    [label]
  );

  const handleMouseLeave = useCallback(() => setTooltip(null), []);

  return (
    <div ref={containerRef} className="activity-heatmap-wrapper" style={{ position: "relative" }}>
      {/* Month labels */}
      <div className="activity-month-labels" style={{ marginLeft: LABEL_WIDTH, display: "flex", gap: 0 }}>
        {monthLabels.map((m, i) => (
          <span
            key={i}
            className="activity-month-label"
            style={{
              position: "absolute",
              left: LABEL_WIDTH + m.weekIndex * (CELL_SIZE + CELL_GAP),
              top: 0,
            }}
          >
            {m.label}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", marginTop: 20, gap: 0 }}>
        {/* Day labels */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: CELL_GAP,
            width: LABEL_WIDTH,
            flexShrink: 0,
          }}
        >
          {DAYS.map((d, i) => (
            <span
              key={i}
              className="activity-day-label"
              style={{ height: CELL_SIZE, lineHeight: `${CELL_SIZE}px` }}
            >
              {d}
            </span>
          ))}
        </div>

        {/* Grid */}
        <div
          className="activity-grid"
          style={{
            display: "flex",
            gap: CELL_GAP,
            overflow: "hidden",
          }}
        >
          {weeks.map((week, wi) => (
            <div key={wi} style={{ display: "flex", flexDirection: "column", gap: CELL_GAP }}>
              {week.map((day, di) =>
                day ? (
                  <div
                    key={di}
                    className="activity-cell"
                    style={{
                      width: CELL_SIZE,
                      height: CELL_SIZE,
                      backgroundColor: colors[day.level],
                      borderRadius: 2,
                      border: day.level > 0 ? "none" : "1px solid rgba(255,255,255,0.06)",
                    }}
                    onMouseEnter={(e) => handleMouseEnter(day, e)}
                    onMouseLeave={handleMouseLeave}
                  />
                ) : (
                  <div key={di} style={{ width: CELL_SIZE, height: CELL_SIZE }} />
                )
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="activity-tooltip"
          style={{
            left: tooltip.x,
            top: tooltip.y - 36,
          }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
}

// ── Stats Bar ───────────────────────────────────────────────────────────────
function StatItem({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="activity-stat">
      <span className="activity-stat-value">{value}</span>
      <span className="activity-stat-label">{label}</span>
    </div>
  );
}

// ── Main Component ──────────────────────────────────────────────────────────
export default function ActivityGraphs({ mode, setMode }: { mode: "leetcode" | "github", setMode: (mode: "leetcode" | "github") => void }) {
  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [leetcodeData, setLeetcodeData] = useState<LeetCodeData | null>(null);
  const [githubError, setGithubError] = useState(false);
  const [leetcodeError, setLeetcodeError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      const [ghRes, lcRes] = await Promise.allSettled([
        fetch("/api/github").then((r) => (r.ok ? r.json() : Promise.reject())),
        fetch("/api/leetcode").then((r) => (r.ok ? r.json() : Promise.reject())),
      ]);

      if (ghRes.status === "fulfilled") setGithubData(ghRes.value);
      else setGithubError(true);

      if (lcRes.status === "fulfilled") setLeetcodeData(lcRes.value);
      else setLeetcodeError(true);

      setLoading(false);
    };
    fetchAll();
  }, []);

  // Compute stats
  const currentYear = new Date().getFullYear();
  const ghTotal = githubData?.total?.[String(currentYear)] ?? 0;
  const ghContribs = githubData?.contributions ?? [];

  const lcUser = leetcodeData?.data?.matchedUser;
  const lcCalendar = lcUser?.userCalendar;
  const lcSubmissions = lcCalendar?.submissionCalendar
    ? parseLeetCodeCalendar(lcCalendar.submissionCalendar)
    : [];
  const lcStreak = lcCalendar?.streak ?? 0;
  const lcActiveDays = lcCalendar?.totalActiveDays ?? 0;
  const lcStats = lcUser?.submitStatsGlobal?.acSubmissionNum ?? [];
  const lcTotalSolved = lcStats.find((s) => s.difficulty === "All")?.count ?? 0;

  if (loading) {
    return (
      <div className="activity-loading">
        <span className="activity-loading-cursor">█</span>
        <span>fetching activity data...</span>
      </div>
    );
  }

  // ── Determine active platform config ──────────────────────────────────
  const isLeetCode = mode === "leetcode";
  const hasError = isLeetCode ? leetcodeError : githubError;
  const platformName = isLeetCode ? "LeetCode" : "GitHub";
  const profileUrl = isLeetCode
    ? "https://leetcode.com/aktionknight"
    : "https://github.com/aktionknight";
  const command = isLeetCode
    ? "$ leetcode stats --calendar"
    : "$ git log --oneline --graph";
  const accentColor = isLeetCode ? "#fb923c" : "#ef4444";

  return (
    <div className="terminal-card activity-card">
      <span className="terminal-card-corner-top-right">+</span>
      <span className="terminal-card-corner-bottom-left">+</span>

      {/* Header */}
      <div className="activity-card-header flex flex-row items-center justify-between relative">
        <div className="flex flex-col gap-2 font-mono text-sm tracking-wider flex-1">
          <div 
            className={`cursor-pointer transition-colors flex items-center gap-2 ${mode === "leetcode" ? "text-red-500" : "text-gray-500 hover:text-gray-400"}`}
            onClick={() => setMode("leetcode")}
          >
            <span className="w-4 text-right">{mode === "leetcode" ? <span className="animate-pulse">{'>'}</span> : " "}</span>
            <span>$ fetch --platform leetcode --stats</span>
          </div>
          <div 
            className={`cursor-pointer transition-colors flex items-center gap-2 ${mode === "github" ? "text-red-500" : "text-gray-500 hover:text-gray-400"}`}
            onClick={() => setMode("github")}
          >
            <span className="w-4 text-right">{mode === "github" ? <span className="animate-pulse">{'>'}</span> : " "}</span>
            <span>$ fetch --platform github --stats</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="activity-icon" style={{ color: accentColor }}>◆</span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="activity-username hidden sm:block"
            style={{ color: accentColor }}
          >
            @aktionknight
          </a>
        </div>
      </div>

      {hasError ? (
        <div className="activity-error">
          <span>⚠ failed to fetch {platformName.toLowerCase()} data</span>
        </div>
      ) : isLeetCode ? (
        <>
          <div className="activity-stats-row">
            <StatItem value={lcTotalSolved} label="problems solved" />
            <StatItem value={lcStreak} label="day streak" />
            <StatItem value={lcActiveDays} label="active days" />
            {lcStats
              .filter((s) => s.difficulty !== "All")
              .map((s) => (
                <StatItem key={s.difficulty} value={s.count} label={s.difficulty.toLowerCase()} />
              ))}
          </div>
          <HeatmapGrid
            contributions={lcSubmissions}
            colors={LEETCODE_COLORS}
            label="submissions"
          />
        </>
      ) : (
        <>
          <div className="activity-stats-row">
            <StatItem value={ghTotal} label={`contributions in ${currentYear}`} />
          </div>
          <HeatmapGrid
            contributions={ghContribs}
            colors={GITHUB_COLORS}
            label="contributions"
          />
        </>
      )}
    </div>
  );
}
