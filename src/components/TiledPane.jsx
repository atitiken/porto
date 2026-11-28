import { motion as Motion } from "framer-motion";

export const TiledPane = ({
  id,
  title,
  path,
  badge,
  isFocused,
  onFocus,
  isMaximized,
  onToggleMaximize,
  className = "",
  children,
}) => {
  return (
    <Motion.section
      layout={onToggleMaximize ? "position" : false}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16 }}
      onClick={() => onFocus?.(id)}
      className={`relative flex flex-col bg-term-bg border transition-colors print-clean ${
        isFocused ? "border-term-active/80" : "border-term-border"
      } ${className}`}
    >
      {/* btop / lazygit notched border header */}
      <header className="flex items-center justify-between px-3 py-1.5 border-b border-term-border bg-term-surface shrink-0 select-none text-xs no-print">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`font-bold truncate ${
              isFocused ? "text-term-active" : "text-term-text"
            }`}
          >
            [{title}]
          </span>
          {path && (
            <span className="hidden sm:inline text-term-muted truncate">
              {path}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {badge && <span className="text-term-muted">{badge}</span>}
          {onToggleMaximize && (
            <button
              type="button"
              aria-expanded={Boolean(isMaximized)}
              onClick={(e) => {
                e.stopPropagation();
                onToggleMaximize(id);
              }}
              className="hidden xl:inline-flex items-center min-h-[28px] px-1.5 text-term-muted hover:text-term-active transition-colors"
              title="Toggle pane zoom (z)"
            >
              {isMaximized ? "[unzoom]" : "[z:zoom]"}
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 sm:p-5 print-clean">{children}</div>
    </Motion.section>
  );
};
