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
      <div className="w-full px-3 py-1.5 md:py-0 md:min-h-[42px] flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs font-mono">
        {/* Row 1 on mobile / Left + Right on desktop */}
        <div className="flex items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => onSelectWorkspace("home")}
              className="min-h-[28px] px-2 py-0.5 bg-term-active text-term-bg font-bold shrink-0"
              title="Return to overview (1)"
            >
              [arch-ai]
            </button>
            <span className="text-term-muted truncate">{activeWs.path}</span>
          </div>

          {/* Mobile utility buttons */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onFocusCli}
              className="min-h-[32px] px-2 text-term-muted hover:text-term-active border border-term-border-control transition-colors"
              title="Focus terminal prompt"
            >
              [cmd]
            </button>
            <button
              type="button"
              onClick={onCycleTheme}
              className="min-h-[32px] px-2 text-term-muted hover:text-term-active border border-term-border-control transition-colors"
              title="Cycle dark terminal preset (carbon / mono / tty)"
            >
              [{THEMES[themeId].badge}]
            </button>
          </div>
        </div>

        {/* Workspace tabs: clean 3x2 grid on small mobile (zero clipping), single strip on md+ */}
        <nav
          aria-label="Portfolio sections"
          className="grid grid-cols-3 sm:flex sm:flex-wrap md:flex-nowrap items-center gap-1"
        >
          {WORKSPACES.map((ws) => {
            const active = ws.id === workspace;
            return (
              <button
                key={ws.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onSelectWorkspace(ws.id)}
                className={`relative min-h-[34px] md:min-h-[28px] px-2.5 py-1 text-center whitespace-nowrap transition-colors ${
                  active
                    ? "text-term-bg font-bold"
                    : "text-term-muted hover:text-term-text hover:bg-term-elevated"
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

        {/* Desktop right utility buttons */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onFocusCli}
            className="min-h-[28px] px-2 text-term-muted hover:text-term-active transition-colors"
            title="Focus command line (/ or Ctrl+K)"
          >
            [/:cmd]
          </button>

          <button
            type="button"
            onClick={onCycleTheme}
            className="min-h-[28px] px-2 text-term-muted hover:text-term-active transition-colors"
            title="Cycle dark terminal preset (carbon / mono / tty)"
          >
            [theme:{THEMES[themeId].badge}]
          </button>
        </div>
      </div>
    </header>
  );
};
