import { useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";

const BOOT_LINES = [
  { status: "OK", text: "Mounted /home/aeriel (tmux multiplexer session)" },
  { status: "OK", text: "Loaded PyTorch 2.x CUDA runtime & ViT modules" },
  { status: "OK", text: "Indexed 2025–2026 devlog (11 chronological commits)" },
  { status: "OK", text: "Enforced confidentiality mask & public CV view" },
];

export const BootSequence = ({ onComplete }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const skipBtnRef = useRef(null);

  useEffect(() => {
    skipBtnRef.current?.focus();

    const lineTimer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= BOOT_LINES.length) {
          clearInterval(lineTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 160);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 1050);

    const handleKey = (e) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        e.preventDefault();
        onComplete();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      clearInterval(lineTimer);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [onComplete]);

  const pct = Math.min(100, Math.round((visibleCount / BOOT_LINES.length) * 100));

  return (
    <Motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Aeriel Nathen portfolio boot sequence"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onComplete}
      className="fixed inset-0 z-50 bg-term-bg text-term-text flex items-center justify-center p-4 cursor-pointer no-print"
    >
      <div className="w-full max-w-xl border border-term-border bg-term-surface p-5 font-mono text-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-term-border pb-2.5">
          <div className="space-y-0.5">
            <div className="font-sans text-sm font-semibold text-term-text">
              Aeriel Nathen — AI Research Engineer &amp; Data Scientist
            </div>
            <div className="text-term-muted flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 bg-term-active term-pulse" aria-hidden="true" />
              <span>systemd-boot :: arch-ai (6.12.9-zen)</span>
            </div>
          </div>

          <button
            ref={skipBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onComplete();
            }}
            className="min-h-[28px] px-2 py-1 border border-term-border-control text-term-active hover:bg-term-active hover:text-term-bg transition-colors whitespace-nowrap shrink-0"
          >
            [Enter: skip]
          </button>
        </div>

        <div className="space-y-1.5 min-h-[104px]" aria-live="polite">
          {BOOT_LINES.slice(0, visibleCount).map((line) => (
            <Motion.div
              key={line.text}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.12 }}
              className="flex items-start gap-2"
            >
              <span className="text-term-muted shrink-0" aria-hidden="true">[</span>
              <span className="text-term-secondary font-semibold shrink-0">{line.status}</span>
              <span className="text-term-muted shrink-0" aria-hidden="true">]</span>
              <span className="text-term-text">{line.text}</span>
            </Motion.div>
          ))}
        </div>

        <div className="border-t border-term-border pt-3 space-y-1.5">
          <div className="flex items-center justify-between gap-3 text-xs text-term-muted">
            <div
              className="flex-1 h-2 bg-term-bg border border-term-border overflow-hidden"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Boot progress"
            >
              <div
                className="h-full bg-term-active transition-all duration-150"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="shrink-0 tabular-nums">{pct}% • click anywhere to enter</span>
          </div>
        </div>
      </div>
    </Motion.div>
  );
};
