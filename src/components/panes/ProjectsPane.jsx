import { motion as Motion } from "framer-motion";
import { PROJECTS } from "../../data/portfolioData";
import { CvModelVisualizer } from "./CvModelVisualizer";

const CATEGORIES = [
  { id: "all", label: "all" },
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
  const visible = PROJECTS.filter((p) => {
    if (category === "all") return p.category !== "archive";
    return p.category === category;
  });

  const activeProject =
    visible.find((p) => p.id === selectedId) || visible[0] || PROJECTS[0];

  return (
    <div className="space-y-4 text-xs">
      {/* Header + Filter tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-term-border pb-2.5">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~/projects</span>$ ranger
          <span className="text-term-muted ml-3 hidden sm:inline">(j/k to navigate)</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onChangeCategory(cat.id);
                  const first = PROJECTS.find((p) =>
                    cat.id === "all" ? p.category !== "archive" : p.category === cat.id
                  );
                  if (first) onSelectProject(first.id);
                }}
                className={`px-2 py-0.5 transition-colors ${
                  active
                    ? "bg-term-active text-term-bg font-bold"
                    : "text-term-muted hover:text-term-text"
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
        <div className="lg:col-span-5 divide-y divide-term-border/50">
          {visible.map((proj) => {
            const selected = activeProject.id === proj.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj.id)}
                className={`relative w-full px-3 py-2.5 text-left transition-colors ${
                  selected ? "text-term-bg" : "hover:bg-term-elevated text-term-text"
                }`}
              >
                {selected && (
                  <Motion.span
                    layoutId="projects-ranger-cursor"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute inset-0 bg-term-active"
                  />
                )}
                <div className="relative z-10 space-y-0.5">
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span className={selected ? "font-bold" : "text-term-warn font-semibold"}>
                      {proj.badge}
                    </span>
                    <span className={selected ? "font-medium" : "text-term-muted"}>
                      {proj.period}
                    </span>
                  </div>
                  <div className="font-semibold truncate">
                    {selected ? "> " : "  "}
                    {proj.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: File Preview */}
        <Motion.div
          key={activeProject.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14 }}
          className="lg:col-span-7 p-4 bg-term-surface/50 space-y-4"
        >
          <div className="border-b border-term-border pb-3 space-y-1">
            <div className="flex items-center justify-between flex-wrap gap-2 text-[11px]">
              <span className="text-term-active font-bold">
                cat ~/projects/{activeProject.id}.md
              </span>
              <span className="text-term-muted">{activeProject.period}</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-[10px]">
              <span className="text-term-warn font-bold">[{activeProject.badge}]</span>
              {activeProject.category === "enterprise" && (
                <span className="text-term-muted">[company identifiers masked]</span>
              )}
            </div>

            <h2 className="text-base sm:text-lg font-bold text-term-text font-sans pt-0.5">
              {activeProject.title}
            </h2>
            <p className="text-term-muted">{activeProject.subtitle}</p>
          </div>

          <p className="text-term-text leading-relaxed">{activeProject.summary}</p>

          <div className="border-l-2 border-term-secondary pl-3 py-0.5 space-y-1">
            <div className="text-[11px] font-bold text-term-secondary">
              # architecture_notes
            </div>
            <p className="text-term-muted leading-relaxed">{activeProject.architecture}</p>
          </div>

          <div className="border-t border-term-border pt-3 space-y-1.5 text-[11px]">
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
                onClick={onToggleVisualizer}
                className="px-2.5 py-1 bg-term-active text-term-bg font-bold hover:opacity-90 transition-opacity"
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
                className="px-2.5 py-1 border border-term-active text-term-active hover:bg-term-active hover:text-term-bg transition-colors font-semibold"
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
