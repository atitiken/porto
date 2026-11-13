import { motion as Motion } from "framer-motion";
import { DEVLOG_ENTRIES } from "../../data/portfolioData";

const FILTERS = ["ALL", "AI/LLM", "CV/ML", "DATA/MLOPS", "SECURITY/GEO"];

export const DevlogPane = ({
  activeFilter,
  onChangeFilter,
  query,
  onChangeQuery,
  selectedId,
  onSelectId,
}) => {
  const q = query.toLowerCase().trim();
  const filtered = DEVLOG_ENTRIES.filter((entry) => {
    const matchesCat = activeFilter === "ALL" || entry.categories.includes(activeFilter);
    if (!matchesCat) return false;
    if (!q) return true;
    const hay = `${entry.id} ${entry.hash} ${entry.date} ${entry.context} ${entry.categories.join(" ")} ${entry.title} ${entry.summary} ${entry.bullets.join(" ")} ${entry.metrics.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  const activeEntry =
    filtered.find((e) => e.id === selectedId) || filtered[0] || DEVLOG_ENTRIES[0];

  return (
    <div className="space-y-4 text-xs">
      {/* Command Header + Grep Input */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 border-b border-term-border pb-2.5">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~/devlog</span>$ git log --graph --since=&quot;2025-01&quot;
          <span className="text-term-muted ml-3 hidden sm:inline">
            (use j/k keys or click row)
          </span>
        </div>

        <div className="flex items-center gap-2 border border-term-border focus-within:border-term-active bg-term-surface px-2.5 py-1 w-full lg:w-72">
          <span className="text-term-active">/</span>
          <input
            type="text"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="grep commits (LiteLLM, EASE, Ollama)..."
            aria-label="Filter devlog commits"
            className="bg-transparent text-term-text placeholder:text-term-muted focus:outline-none w-full min-w-0"
          />
          {query && (
            <button
              type="button"
              onClick={() => onChangeQuery("")}
              className="text-[11px] text-term-muted hover:text-term-active shrink-0"
              title="Clear filter"
            >
              [x]
            </button>
          )}
        </div>
      </div>

      {/* Flat Category Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
        {FILTERS.map((tag) => {
          const active = activeFilter === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onChangeFilter(tag)}
              className={`px-2 py-0.5 transition-colors ${
                active
                  ? "bg-term-active text-term-bg font-bold"
                  : "text-term-muted hover:text-term-text"
              }`}
            >
              [{tag}]
            </button>
          );
        })}
        <span className="ml-auto text-term-muted">
          {filtered.length}/{DEVLOG_ENTRIES.length} commits
        </span>
      </div>

      {/* lazygit-style Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-term-border divide-y lg:divide-y-0 lg:divide-x divide-term-border">
        {/* Left: Commit List */}
        <div className="lg:col-span-5 divide-y divide-term-border/50 max-h-[560px] overflow-y-auto">
          {filtered.map((entry, idx) => {
            const selected = activeEntry?.id === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => onSelectId(entry.id)}
                className={`relative w-full px-3 py-2.5 text-left transition-colors ${
                  selected ? "text-term-bg" : "hover:bg-term-elevated text-term-text"
                }`}
              >
                {selected && (
                  <Motion.span
                    layoutId="devlog-active-commit"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute inset-0 bg-term-active"
                  />
                )}
                <div className="relative z-10 space-y-0.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className={selected ? "font-bold" : "text-term-warn font-semibold"}>
                      {idx === 0 ? "* " : "| "}
                      {entry.hash}
                    </span>
                    <span className={selected ? "font-semibold" : "text-term-muted"}>
                      {entry.date}
                    </span>
                  </div>
                  <div className="font-semibold leading-snug line-clamp-2">
                    {entry.title}
                  </div>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="p-4 text-term-muted">
              0 commits matched &quot;{query}&quot;.
            </div>
          )}
        </div>

        {/* Right: Commit Diff / Inspection Buffer */}
        <div className="lg:col-span-7 p-4 bg-term-surface/50">
          {activeEntry && (
            <Motion.div
              key={activeEntry.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.14 }}
              className="space-y-4"
            >
              <div className="border-b border-term-border pb-3 space-y-1">
                <div className="flex items-center justify-between flex-wrap gap-2 text-[11px]">
                  <span className="text-term-active font-bold">
                    commit {activeEntry.hash} ({activeEntry.date})
                  </span>
                  <span className="text-term-muted">{activeEntry.context}</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-term-text font-sans">
                  {activeEntry.title}
                </h2>
                <div className="text-[11px] text-term-muted">
                  tags: {activeEntry.categories.join("  •  ")}
                </div>
              </div>

              <p className="text-term-text leading-relaxed">{activeEntry.summary}</p>

              <div className="space-y-2 border-t border-term-border pt-3">
                <div className="text-[11px] text-term-secondary font-bold">
                  diff --git a/architecture b/execution
                </div>
                <ul className="space-y-2">
                  {activeEntry.bullets.map((b, bIdx) => (
                    <Motion.li
                      key={bIdx}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.12, delay: bIdx * 0.03 }}
                      className="flex items-start gap-2 text-term-text leading-relaxed"
                    >
                      <span className="text-term-secondary shrink-0">+</span>
                      <span>{b}</span>
                    </Motion.li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-term-border pt-2.5 text-[11px] text-term-active">
                verified_metrics: {activeEntry.metrics.join("  |  ")}
              </div>
            </Motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
