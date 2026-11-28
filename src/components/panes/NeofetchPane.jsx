import { useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import profilePic from "../../assets/foto.webp";
import { PROFILE } from "../../data/portfolioData";
import { THEMES } from "../../data/themes";

const ASCII_CHARS = "@%#*+=-:. ";

const LAUNCH_ITEMS = [
  {
    id: "devlog",
    title: "1+ Year Engineering & Research Devlog",
    cmd: "journalctl --since='2025-01'",
  },
  {
    id: "projects",
    title: "Published Papers, Production AI & Archive",
    cmd: "ls ~/projects/",
  },
  {
    id: "vit",
    title: "4-Stage Proposed Vision Transformer Diagram",
    cmd: "vit --stages",
  },
  {
    id: "cv",
    title: "Interactive Masked CV & A4 Print Export",
    cmd: "cat ~/cv.md",
  },
  {
    id: "contact",
    title: "Direct Contact & Email Dispatch",
    cmd: "./contact.sh",
  },
];

export const NeofetchPane = ({ themeId = "carbon", onNavigate, onRunCommand }) => {
  const [asciiMode, setAsciiMode] = useState(false);
  const [asciiLines, setAsciiLines] = useState([]);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  const sampleAscii = (imgEl) => {
    if (!imgEl || !imgEl.naturalWidth) return;
    const cols = 42;
    const rows = 22;
    const canvas = canvasRef.current || document.createElement("canvas");
    canvas.width = cols;
    canvas.height = rows;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(imgEl, 0, 0, cols, rows);
    const { data } = ctx.getImageData(0, 0, cols, rows);
    const lines = [];
    for (let y = 0; y < rows; y++) {
      let rowStr = "";
      for (let x = 0; x < cols; x++) {
        const i = (y * cols + x) * 4;
        const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
        const charIdx = Math.min(
          ASCII_CHARS.length - 1,
          Math.floor(((255 - lum) / 255) * (ASCII_CHARS.length - 1))
        );
        rowStr += ASCII_CHARS[charIdx];
      }
      lines.push(rowStr);
    }
    setAsciiLines(lines);
  };

  const handleToggleAscii = () => {
    setAsciiMode((prev) => {
      const next = !prev;
      if (next && asciiLines.length === 0) {
        if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
          sampleAscii(imgRef.current);
        } else {
          const img = new Image();
          img.onload = () => sampleAscii(img);
          img.src = profilePic;
        }
      }
      return next;
    });
  };

  const ansiPalette = (THEMES[themeId] || THEMES.carbon).ansiPalette;

  return (
    <div className="space-y-5 text-xs">
      {/* Prompt */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2.5">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~</span>$ neofetch
        </div>
        <button
          type="button"
          onClick={() => onNavigate("contact")}
          className="min-h-[28px] px-1.5 text-xs text-term-secondary hover:text-term-active transition-colors"
        >
          <span aria-hidden="true">● </span>status: open to AI/ML research &amp; engineering
        </button>
      </div>

      {/* Neofetch Split */}
      <div className="flex flex-col md:flex-row gap-5 items-start">
        <div className="shrink-0">
          <button
            type="button"
            aria-pressed={asciiMode}
            onClick={handleToggleAscii}
            className="group block w-44 border border-term-border-control hover:border-term-active bg-term-surface overflow-hidden text-left transition-colors"
            title="Toggle photo / live ASCII matrix"
          >
            <div className="w-44 h-44 overflow-hidden relative bg-term-bg">
              <img
                ref={imgRef}
                src={profilePic}
                alt={`Portrait of ${PROFILE.name}`}
                width={176}
                height={176}
                decoding="async"
                className={`w-full h-full object-cover grayscale-[15%] contrast-110 ${
                  asciiMode ? "hidden" : "block"
                }`}
              />
              {asciiMode && (
                <>
                  <span className="sr-only">Portrait of {PROFILE.name} rendered in ASCII art mode</span>
                  <pre
                    aria-hidden="true"
                    className="w-full h-full p-1.5 text-[6px] leading-[7.5px] text-term-active bg-term-bg flex flex-col justify-center overflow-hidden font-mono select-none"
                  >
                    {asciiLines.length > 0 ? asciiLines.join("\n") : "sampling..."}
                  </pre>
                </>
              )}
            </div>
            <div className="min-h-[30px] text-xs text-term-muted group-hover:text-term-active flex items-center justify-between border-t border-term-border px-2 py-1 transition-colors">
              <span>{asciiMode ? "view: ascii_tty" : "view: rgb_raw"}</span>
              <span>[toggle]</span>
            </div>
          </button>
          <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
        </div>

        {/* Spec Table */}
        <div className="flex-1 w-full space-y-3 min-w-0">
          <div>
            <div className="text-term-active font-bold">
              {PROFILE.username}@{PROFILE.hostname}
            </div>
            <div className="text-term-border-control select-none" aria-hidden="true">
              ─────────────────────────────
            </div>
            <h1 className="font-sans text-xl sm:text-2xl font-bold text-term-text mt-1 tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="font-sans text-sm text-term-muted font-medium">
              {PROFILE.role}
            </p>
          </div>

          <dl className="space-y-1.5 text-xs">
            {PROFILE.neofetch.map((item) => (
              <div key={item.key} className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="text-term-active font-semibold sm:w-20 shrink-0">
                  {item.key}:
                </dt>
                <dd className="text-term-text">{item.value}</dd>
              </div>
            ))}
          </dl>

          {/* Theme-synced 8-color ANSI blocks */}
          <div className="flex items-center pt-1" aria-hidden="true">
            {ansiPalette.map((hex, i) => (
              <span
                key={`${hex}-${i}`}
                className="w-5 h-3 inline-block"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Summary in readable IBM Plex Sans */}
      <div className="border-l-2 border-term-active pl-3.5 py-0.5 max-w-[68ch]">
        <p className="font-sans text-sm text-term-text leading-relaxed">{PROFILE.summary}</p>
      </div>

      {/* Dual-coded Quick Jump Launcher */}
      <div className="space-y-1 pt-1">
        <div className="text-xs text-term-muted pb-1.5 border-b border-term-border">
          # quick jump — click a section or type commands below
        </div>
        <div className="divide-y divide-term-border/60">
          {LAUNCH_ITEMS.map((item, idx) => {
            const isSelected = hoveredIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onFocus={() => setHoveredIdx(idx)}
                onClick={() => (item.id === "vit" ? onRunCommand("vit") : onNavigate(item.id))}
                className={`relative w-full min-h-[38px] text-left px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 transition-colors ${
                  isSelected ? "bg-term-active/15" : "hover:bg-term-elevated"
                }`}
              >
                {isSelected && (
                  <Motion.span
                    layoutId="neofetch-fzf-rail"
                    transition={{ type: "spring", stiffness: 520, damping: 38 }}
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-term-active"
                  />
                )}
                <span className="relative z-10 font-sans text-sm font-medium text-term-text">
                  <span className="font-mono text-xs text-term-active mr-1.5" aria-hidden="true">
                    {isSelected ? ">" : " "}
                  </span>
                  {item.title}
                </span>
                <span className="relative z-10 font-mono text-xs text-term-muted sm:text-term-active shrink-0">
                  {item.cmd}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
