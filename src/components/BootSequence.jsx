import { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";

const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const BOOT_LINES = [
  { status: "OK", text: "Mounted /home/aeriel (tmux multiplexer session)" },
  { status: "OK", text: "Loaded PyTorch 2.x CUDA runtime & ViT modules" },
  { status: "OK", text: "Indexed 2025–2026 devlog (11 chronological commits)" },
  { status: "OK", text: "Enforced confidentiality mask & public CV view" },
];

export const BootSequence = ({ onComplete }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const spinTimer = setInterval(() => {
      setFrame((f) => (f + 1) % SPINNER_FRAMES.length);
    }, 75);

    const lineTimer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= BOOT_LINES.length) {
          clearInterval(lineTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 170);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 1150);

    const handleKey = (e) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        onComplete();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      clearInterval(spinTimer);
      clearInterval(lineTimer);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [onComplete]);

  const progressBlocks = Math.min(20, Math.round((visibleCount / BOOT_LINES.length) * 20));
  const bar = `${"█".repeat(progressBlocks)}${"░".repeat(20 - progressBlocks)}`;

  return (
    <Motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onComplete}
      className="fixed inset-0 z-50 bg-[#050505] text-[#d4d4d8] flex items-center justify-center p-4 cursor-pointer no-print"
    >
      <div className="w-full max-w-xl border border-[#262626] bg-[#09090b] p-5 font-mono text-xs space-y-3">
        <div className="flex items-center justify-between border-b border-[#262626] pb-2 text-[#71717a]">
          <span>
            <span className="text-[#e5c07b] mr-1.5">{SPINNER_FRAMES[frame]}</span>
            systemd-boot :: arch-ai (6.12.9-zen)
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onComplete();
            }}
            className="text-[#e5c07b] hover:underline"
          >
            [Enter: skip]
          </button>
        </div>

        <div className="space-y-1.5 min-h-[104px]">
          {BOOT_LINES.slice(0, visibleCount).map((line) => (
            <Motion.div
              key={line.text}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.12 }}
              className="flex items-start gap-2"
            >
              <span className="text-[#71717a] shrink-0">[</span>
              <span className="text-[#87af87] font-semibold shrink-0">{line.status}</span>
              <span className="text-[#71717a] shrink-0">]</span>
              <span className="text-[#d4d4d8]">{line.text}</span>
            </Motion.div>
          ))}
        </div>

        <div className="border-t border-[#262626] pt-2.5 flex items-center justify-between text-[11px] text-[#71717a]">
          <span>
            [<span className="text-[#e5c07b]">{bar}</span>]
          </span>
          <span>click or press Enter</span>
        </div>
      </div>
    </Motion.div>
  );
};
