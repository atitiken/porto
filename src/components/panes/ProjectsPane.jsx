import { useMemo, useRef } from "react";
import { motion as Motion } from "framer-motion";
import { filterProjects } from "../../data/filters";
import { PROJECTS } from "../../data/portfolioData";
import { CvModelVisualizer } from "./CvModelVisualizer";

const CATEGORIES = [
  { id: "all", label: "featured" },
  { id: "research", label: "research" },
  { id: "enterprise", label: "enterprise" },
  { id: "archive", label: "archive/" },
];

export const ProjectsPane = ({
  category,
  onChangeCategory,
  selectedId,
  onSelectProject,
  showVisualizer,
  onToggleVisualizer,
}) => {
  const detailRef = useRef(null);

  const visible = useMemo(() => filterProjects(PROJECTS, category), [category]);

  const activeProject =
    visible.find((p) => p.id === selectedId) || visible[0] || PROJECTS[0];

  const handleSelect = (id) => {
    onSelectProject(id);
    if (window.innerWidth < 1024) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Header + Filter tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-term-border pb-3">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~/projects</span>$ ranger
          <span className="text-term-muted ml-3 hidden sm:inline">(j/k to navigate)</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  onChangeCategory(cat.id);
                  const nextVisible = filterProjects(PROJECTS, cat.id);
                  if (nextVisible[0]) onSelectProject(nextVisible[0].id);
                }}
                className={`min-h-[28px] px-2.5 py-1 transition-colors ${
                  active
                    ? "bg-term-active text-term-bg font-bold"
                    : "text-term-muted hover:text-term-text hover:bg-term-elevated"
                }`}
              >
                [{cat.label}]
              </button>
            );
          })}
        </div>
      </div>

      {/* ranger 2-Column File Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-term-border divide-y lg:divide-y-0 lg:divide-x divide-term-border">
        {/* Left: File List */}
        <div className="lg:col-span-5 divide-y divide-term-border/60">
          {visible.map((proj) => {
            const selected = activeProject.id === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                data-selected-row={selected ? "true" : undefined}
                aria-current={selected ? "true" : undefined}
                onClick={() => handleSelect(proj.id)}
                className={`relative w-full px-3.5 py-3 text-left transition-colors ${
                  selected ? "bg-term-active/15" : "hover:bg-term-elevated"
                }`}
              >
                {selected && (
                  <Motion.span
                    layoutId="projects-ranger-cursor"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-term-active"
                  />
                )}
                <div className="relative z-10 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={selected ? "text-term-active font-bold" : "text-term-warn font-semibold"}>
                      {proj.badge}
                    </span>
                    <span className="text-term-muted shrink-0">{proj.period}</span>
                  </div>
                  <div className="font-sans text-sm font-semibold text-term-text leading-snug">
                    <span className="font-mono text-xs text-term-active mr-1" aria-hidden="true">
                      {selected ? ">" : " "}
                    </span>
                    {proj.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: File Preview */}
        <Motion.div
          ref={detailRef}
          key={activeProject.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14 }}
          className="lg:col-span-7 p-4 sm:p-5 bg-term-surface/50 space-y-4"
        >
          <div className="border-b border-term-border pb-3 space-y-1.5">
            <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
              <span className="text-term-active font-bold">
                cat ~/projects/{activeProject.category === "archive" ? "archive/" : ""}{activeProject.id}.md
              </span>
              <span className="text-term-muted">{activeProject.period}</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className="text-term-warn font-bold">[{activeProject.badge}]</span>
              {activeProject.category === "enterprise" && (
                <span className="text-term-muted">[company identifiers masked]</span>
              )}
            </div>

            <h1 className="font-sans text-lg sm:text-xl font-bold text-term-text pt-0.5 leading-snug">
              {activeProject.title}
            </h1>
            <p className="font-sans text-sm text-term-muted">{activeProject.subtitle}</p>
          </div>

          <p className="font-sans text-sm text-term-text leading-relaxed max-w-[68ch]">
            {activeProject.summary}
          </p>

          <div className="border-l-2 border-term-secondary pl-3.5 py-0.5 space-y-1 max-w-[68ch]">
            <h2 className="text-xs font-bold text-term-secondary">
              # architecture_notes
            </h2>
            <p className="font-sans text-sm text-term-muted leading-relaxed">
              {activeProject.architecture}
            </p>
          </div>

          <div className="border-t border-term-border pt-3 space-y-1.5 text-xs">
            <div>
              <span className="text-term-muted">metrics: </span>
              <span className="text-term-active">{activeProject.metrics.join("  |  ")}</span>
            </div>
            <div>
              <span className="text-term-muted">stack:   </span>
              <span className="text-term-text">{activeProject.stack.join("  •  ")}</span>
            </div>
          </div>

          {/* Bracket Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {activeProject.hasVisualizer && (
              <button
                type="button"
                aria-expanded={showVisualizer}
                onClick={onToggleVisualizer}
                className="min-h-[34px] px-3 py-1.5 bg-term-active text-term-bg font-bold hover:opacity-90 transition-opacity"
              >
                {showVisualizer ? "[hide_vit_pipeline]" : "[launch_vit_pipeline]"}
              </button>
            )}

            {activeProject.links.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[34px] px-3 py-1.5 border border-term-active text-term-active hover:bg-term-active hover:text-term-bg transition-colors font-semibold"
              >
                [{lnk.label} ↗]
              </a>
            ))}
          </div>

          {activeProject.hasVisualizer && showVisualizer && <CvModelVisualizer />}
        </Motion.div>
      </div>
    </div>
  );
};
