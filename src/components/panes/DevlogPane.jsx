import { useMemo, useRef } from "react";
import { motion as Motion } from "framer-motion";
import { filterDevlogEntries } from "../../data/filters";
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
  const detailRef = useRef(null);

  const filtered = useMemo(
    () => filterDevlogEntries(DEVLOG_ENTRIES, activeFilter, query),
    [activeFilter, query]
  );

  const activeEntry =
    filtered.length > 0
      ? filtered.find((e) => e.id === selectedId) || filtered[0]
      : null;

  const handleSelectRow = (id) => {
    onSelectId(id);
    if (window.innerWidth < 1024) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Command Header + Grep Input */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-term-border pb-3">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~/devlog</span>$ git log --graph --since=&quot;2025-01&quot;
          <span className="text-term-muted ml-3 hidden sm:inline">
            (j/k keys or click row)
          </span>
        </div>

        <div className="flex items-center gap-2 border border-term-border-control focus-within:border-term-active bg-term-surface px-2.5 py-1.5 w-full lg:w-72">
          <span className="text-term-active select-none" aria-hidden="true">/</span>
          <input
            type="text"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="filter commits (LiteLLM, EASE)..."
            aria-label="Filter devlog commits"
            className="bg-transparent text-base sm:text-xs text-term-text placeholder:text-term-muted focus:outline-none w-full min-w-0"
          />
          {query && (
            <button
              type="button"
              onClick={() => onChangeQuery("")}
              className="min-w-[28px] min-h-[28px] text-xs text-term-muted hover:text-term-active shrink-0 flex items-center justify-center"
              aria-label="Clear commit filter"
              title="Clear filter"
            >
              [x]
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {FILTERS.map((tag) => {
          const active = activeFilter === tag;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={active}
              onClick={() => onChangeFilter(tag)}
              className={`min-h-[28px] px-2.5 py-1 transition-colors ${
                active
                  ? "bg-term-active text-term-bg font-bold"
                  : "text-term-muted hover:text-term-text hover:bg-term-elevated"
              }`}
            >
              [{tag}]
            </button>
          );
        })}
        <span className="ml-auto text-term-muted tabular-nums" aria-live="polite">
          {filtered.length}/{DEVLOG_ENTRIES.length} commits
        </span>
      </div>

      {/* lazygit-style Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-term-border divide-y lg:divide-y-0 lg:divide-x divide-term-border">
        {/* Left: Commit List */}
        <div className="lg:col-span-5 divide-y divide-term-border/60 lg:max-h-[600px] lg:overflow-y-auto">
          {filtered.map((entry, idx) => {
            const selected = activeEntry?.id === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                data-selected-row={selected ? "true" : undefined}
                aria-current={selected ? "true" : undefined}
                onClick={() => handleSelectRow(entry.id)}
                className={`relative w-full px-3.5 py-3 text-left transition-colors ${
                  selected ? "bg-term-active/15" : "hover:bg-term-elevated"
                }`}
              >
                {selected && (
                  <Motion.span
                    layoutId="devlog-active-commit"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-term-active"
                  />
                )}
                <div className="relative z-10 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={selected ? "text-term-active font-bold" : "text-term-warn font-semibold"}>
                      {idx === 0 ? "* " : "| "}
                      {entry.hash}
                    </span>
                    <span className="text-term-muted">{entry.date}</span>
                  </div>
                  <div className="font-sans text-sm font-semibold text-term-text leading-snug line-clamp-2">
                    {entry.title}
                  </div>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className="p-5 space-y-3 text-term-muted">
              <p className="font-sans text-sm">
                0 commits matched {query ? `"${query}"` : `filter "${activeFilter}"`}.
              </p>
              <button
                type="button"
                onClick={() => {
                  onChangeQuery("");
                  onChangeFilter("ALL");
                }}
                className="min-h-[32px] px-3 py-1 border border-term-border-control text-term-active hover:bg-term-active hover:text-term-bg transition-colors"
              >
                [reset search &amp; filters]
              </button>
            </div>
          )}
        </div>

        {/* Right: Commit Diff / Inspection Buffer */}
        <div ref={detailRef} className="lg:col-span-7 p-4 sm:p-5 bg-term-surface/50">
          {activeEntry ? (
            <Motion.div
              key={activeEntry.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.14 }}
              className="space-y-4"
            >
              <div className="border-b border-term-border pb-3 space-y-1.5">
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                  <span className="text-term-active font-bold">
                    commit {activeEntry.hash} ({activeEntry.date})
                  </span>
                  <span className="text-term-muted">{activeEntry.context}</span>
                </div>
                <h1 className="font-sans text-lg sm:text-xl font-bold text-term-text leading-snug">
                  {activeEntry.title}
                </h1>
                <div className="text-xs text-term-muted">
                  tags: {activeEntry.categories.join("  •  ")}
                </div>
              </div>

              <p className="font-sans text-sm text-term-text leading-relaxed max-w-[68ch]">
                {activeEntry.summary}
              </p>

              <div className="space-y-2.5 border-t border-term-border pt-3.5">
                <h2 className="text-xs text-term-secondary font-bold">
                  diff --git a/architecture b/execution
                </h2>
                <ul className="space-y-2.5 max-w-[68ch]">
                  {activeEntry.bullets.map((b, bIdx) => (
                    <Motion.li
                      key={bIdx}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.12, delay: bIdx * 0.03 }}
                      className="flex items-start gap-2 font-sans text-sm text-term-text leading-relaxed"
                    >
                      <span className="font-mono text-xs text-term-secondary shrink-0 mt-1" aria-hidden="true">
                        +
                      </span>
                      <span>{b}</span>
                    </Motion.li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-term-border pt-3 text-xs text-term-active">
                verified_metrics: {activeEntry.metrics.join("  |  ")}
              </div>
            </Motion.div>
          ) : (
            <div className="py-10 text-center space-y-3">
              <h1 className="font-sans text-base font-semibold text-term-text">
                No matching devlog entries
              </h1>
              <p className="font-sans text-sm text-term-muted">
                Clear the active query or switch back to [ALL] to inspect all {DEVLOG_ENTRIES.length} engineering milestones.
              </p>
              <button
                type="button"
                onClick={() => {
                  onChangeQuery("");
                  onChangeFilter("ALL");
                }}
                className="min-h-[34px] px-3 py-1.5 bg-term-active text-term-bg font-bold"
              >
                [show all commits]
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
