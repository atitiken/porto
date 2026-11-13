import { useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import profilePic from "../../assets/foto.jpg";
import { PROFILE } from "../../data/portfolioData";

const ASCII_CHARS = "@%#*+=-:. ";

const LAUNCH_ITEMS = [
  { id: "devlog", cmd: "journalctl --since='2025-01'", desc: "1+ Year Monthly Engineering & Research Devlog" },
  { id: "projects", cmd: "ls ~/projects/", desc: "Published Papers, Anonymized Enterprise AI & Archive" },
  { id: "cv", cmd: "cat ~/cv.md", desc: "Public-Safe Interactive CV + A4 Print Export" },
  { id: "vit", cmd: "vit --stages", desc: "4-Stage Proposed Computer Vision Model Diagram" },
];

export const NeofetchPane = ({ onNavigate, onRunCommand }) => {
  const [asciiMode, setAsciiMode] = useState(false);
  const [asciiLines, setAsciiLines] = useState([]);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!asciiMode || asciiLines.length > 0) return;
    const img = new Image();
    img.src = profilePic;
    img.onload = () => {
      const cols = 42;
      const rows = 22;
      const canvas = canvasRef.current || document.createElement("canvas");
      canvas.width = cols;
      canvas.height = rows;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, cols, rows);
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
  }, [asciiMode, asciiLines.length]);

  return (
    <div className="space-y-5 text-xs">
      {/* Prompt */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~</span>$ neofetch
        </div>
        <span className="text-term-secondary text-[11px]">
          ● status: open to AI/ML research &amp; engineering
        </span>
      </div>

      {/* Neofetch Split */}
      <div className="flex flex-col md:flex-row gap-5 items-start">
        <div className="shrink-0 space-y-1.5">
          <button
            type="button"
            onClick={() => setAsciiMode((prev) => !prev)}
            className="block w-44 h-44 border border-term-border hover:border-term-active bg-term-surface overflow-hidden text-left focus:outline-none transition-colors"
            title="Toggle photo / live ASCII matrix"
          >
            {!asciiMode ? (
              <img
                src={profilePic}
                alt={PROFILE.name}
                className="w-full h-full object-cover grayscale-[20%] contrast-110"
              />
            ) : (
              <pre className="w-full h-full p-1.5 text-[6px] leading-[7px] text-term-active bg-[#050505] flex flex-col justify-center overflow-hidden font-mono select-none">
                {asciiLines.length > 0 ? asciiLines.join("\n") : "sampling..."}
              </pre>
            )}
          </button>
          <button
            type="button"
            onClick={() => setAsciiMode((prev) => !prev)}
            className="w-44 text-[11px] text-term-muted hover:text-term-active flex items-center justify-between border border-term-border px-2 py-0.5"
          >
            <span>{asciiMode ? "view: ascii_tty" : "view: rgb_raw"}</span>
            <span>[toggle]</span>
          </button>
          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Spec Table */}
        <div className="flex-1 w-full space-y-2.5">
          <div>
            <div className="text-term-active font-bold">
              {PROFILE.username}@{PROFILE.hostname}
            </div>
            <div className="text-term-muted">─────────────────────────────</div>
            <h1 className="text-lg sm:text-xl font-bold text-term-text mt-1">
              {PROFILE.name} <span className="text-term-muted font-normal">— {PROFILE.role}</span>
            </h1>
          </div>

          <dl className="space-y-1">
            {PROFILE.neofetch.map((item) => (
              <div key={item.key} className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="text-term-active font-semibold sm:w-20 shrink-0">
                  {item.key}:
                </dt>
                <dd className="text-term-text">{item.value}</dd>
              </div>
            ))}
          </dl>

          {/* Terminal 8-color ANSI blocks */}
          <div className="flex items-center pt-1">
            {["#18181b", "#d7875f", "#87af87", "#e5c07b", "#71717a", "#a1a1aa", "#d4d4d8", "#fafafa"].map(
              (hex) => (
                <span
                  key={hex}
                  className="w-5 h-3 inline-block"
                  style={{ backgroundColor: hex }}
                />
              )
            )}
          </div>
        </div>
      </div>

      {/* Summary line */}
      <div className="border-l-2 border-term-active pl-3 py-0.5 text-term-muted leading-relaxed">
        <span className="text-term-text">{PROFILE.summary}</span>
      </div>

      {/* fzf-style Flat Interactive Launcher List */}
      <div className="space-y-1 pt-1">
        <div className="text-[11px] text-term-muted pb-1 border-b border-term-border">
          # quick jump (click or type command below)
        </div>
        {LAUNCH_ITEMS.map((item, idx) => {
          const isSelected = hoveredIdx === idx;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => (item.id === "vit" ? onRunCommand("vit") : onNavigate(item.id))}
              className="relative w-full text-left px-2 py-1.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono"
            >
              {isSelected && (
                <Motion.span
                  layoutId="neofetch-fzf-cursor"
                  transition={{ type: "spring", stiffness: 520, damping: 38 }}
                  className="absolute inset-0 bg-term-active"
                />
              )}
              <span
                className={`relative z-10 font-semibold ${
                  isSelected ? "text-term-bg" : "text-term-active"
                }`}
              >
                {isSelected ? "> " : "  "}
                {item.cmd}
              </span>
              <span
                className={`relative z-10 text-[11px] ${
                  isSelected ? "text-term-bg/85" : "text-term-muted"
                }`}
              >
                {item.desc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
