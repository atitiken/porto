import { motion as Motion } from "framer-motion";
import { THEMES } from "../data/themes";
import { WORKSPACES } from "../data/virtualFs";

export const TopBar = ({
  workspace,
  onSelectWorkspace,
  themeId,
  onCycleTheme,
  onFocusCli,
}) => {
  const activeWs = WORKSPACES.find((w) => w.id === workspace) || WORKSPACES[0];

  return (
    <header className="sticky top-0 z-30 border-b border-term-border bg-term-surface no-print">
      <div className="w-full px-3 h-9 flex items-center justify-between gap-3 text-xs font-mono">
        {/* Left: tmux session tag + path */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="px-1.5 py-0.5 bg-term-active text-term-bg font-bold">
            [arch-ai]
          </span>
          <span className="hidden md:inline text-term-muted">{activeWs.path}</span>
        </div>

        {/* Center: tmux window tabs */}
        <nav aria-label="Workspaces" className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {WORKSPACES.map((ws) => {
            const active = ws.id === workspace;
            return (
              <button
                key={ws.id}
                type="button"
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative px-2 py-0.5 whitespace-nowrap transition-colors ${
                  active
                    ? "text-term-bg font-bold"
                    : "text-term-muted hover:text-term-text"
                }`}
              >
                {active && (
                  <Motion.span
                    layoutId="tmux-active-tab"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    className="absolute inset-0 bg-term-active"
                  />
                )}
                <span className="relative z-10">
                  {ws.num}:{ws.label}
                  {active ? "*" : ""}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Keyboard hints + theme switch */}
        <div className="flex items-center gap-3 shrink-0 text-[11px]">
          <button
            type="button"
            onClick={onFocusCli}
            className="hidden sm:inline text-term-muted hover:text-term-active transition-colors"
            title="Focus command line (/ or Ctrl+K)"
          >
            [/:cmd]
          </button>

          <button
            type="button"
            onClick={onCycleTheme}
            className="text-term-muted hover:text-term-active transition-colors"
            title="Cycle dark terminal preset (carbon / mono / tty)"
          >
            [theme:{THEMES[themeId].badge}]
          </button>
        </div>
      </div>
    </header>
  );
};
