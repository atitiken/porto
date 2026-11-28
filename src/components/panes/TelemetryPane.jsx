import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { ACTIVITIES, EXPERIENCE, TELEMETRY_TABS } from "../../data/portfolioData";

export const TelemetryPane = () => {
  const [tab, setTab] = useState("manifest");

  return (
    <div className="space-y-4 text-xs">
      {/* Header + Tab switch */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2.5">
        <div className="text-term-muted flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-term-active term-pulse" aria-hidden="true" />
          <span>proc/ai-env</span>
        </div>

        <div role="tablist" aria-label="Telemetry view" className="flex items-center gap-1.5">
          {[
            { id: "manifest", label: "manifest" },
            { id: "metrics", label: "benchmarks" },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`min-h-[28px] px-2.5 py-1 transition-colors ${
                  active
                    ? "bg-term-active text-term-bg font-bold"
                    : "text-term-muted hover:text-term-text hover:bg-term-elevated"
                }`}
              >
                [{item.label}]
              </button>
            );
          })}
        </div>
      </div>

      {/* Manifest View */}
      {tab === "manifest" && (
        <div role="tabpanel" className="space-y-3">
          {TELEMETRY_TABS.manifest.map((group, idx) => (
            <Motion.div
              key={group.group}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.14, delay: idx * 0.03 }}
              className="border-b border-term-border/70 pb-3 last:border-none"
            >
              <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                <span className="text-term-active font-semibold">[{group.group}]</span>
                <span className="text-term-muted">{group.pkg}</span>
              </div>
              <div className="font-sans text-sm text-term-text leading-relaxed">
                {group.items.join("  •  ")}
              </div>
            </Motion.div>
          ))}
        </div>
      )}

      {/* Benchmarks View */}
      {tab === "metrics" && (
        <div role="tabpanel" className="divide-y divide-term-border/70">
          {TELEMETRY_TABS.metrics.map((m, idx) => (
            <Motion.div
              key={m.metric}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.14, delay: idx * 0.03 }}
              className="py-2.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-term-text font-medium">{m.metric}</div>
                <div className="text-xs text-term-muted">{m.delta}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-term-active font-bold tabular-nums">{m.value}</div>
                <div className="text-xs text-term-secondary tracking-wider" aria-hidden="true">
                  {m.spark}
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      )}

      {/* Active Roles Table (Wraps cleanly on narrow screens) */}
      <div className="pt-2.5 border-t border-term-border space-y-2">
        <h2 className="text-xs text-term-muted uppercase font-semibold tracking-wide">
          # uptime &amp; active_roles
        </h2>
        <div className="divide-y divide-term-border/70">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className="py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3"
            >
              <div className="min-w-0">
                <div className="font-sans text-sm text-term-text font-semibold leading-snug">
                  {exp.role}
                </div>
                <div className="text-xs text-term-muted leading-snug mt-0.5">{exp.org}</div>
              </div>
              <span className="text-xs text-term-active shrink-0">{exp.period}</span>
            </div>
          ))}
          {ACTIVITIES.slice(0, 1).map((act) => (
            <div
              key={act.role}
              className="py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-3"
            >
              <div className="min-w-0">
                <div className="font-sans text-sm text-term-text font-semibold leading-snug">
                  {act.role}
                </div>
                <div className="text-xs text-term-muted leading-snug mt-0.5">{act.org}</div>
              </div>
              <span className="text-xs text-term-secondary shrink-0">{act.period}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
