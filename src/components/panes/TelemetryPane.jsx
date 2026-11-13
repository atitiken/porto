import { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { ACTIVITIES, EXPERIENCE, TELEMETRY_TABS } from "../../data/portfolioData";

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

export const TelemetryPane = () => {
  const [tab, setTab] = useState("manifest");
  const [spinIdx, setSpinIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setSpinIdx((prev) => (prev + 1) % SPINNER.length);
    }, 110);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="space-y-4 text-xs">
      {/* Header + Tab switch */}
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2">
        <div className="text-term-muted">
          <span className="text-term-active mr-1.5">{SPINNER[spinIdx]}</span>
          <span>proc/ai-env</span>
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          {[
            { id: "manifest", label: "1:manifest" },
            { id: "metrics", label: "2:benchmarks" },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-2 py-0.5 transition-colors ${
                  active
                    ? "bg-term-active text-term-bg font-bold"
                    : "text-term-muted hover:text-term-text"
                }`}
              >
                [{item.label}]
              </button>
            );
          })}
        </div>
      </div>

      {/* Manifest View (No arbitrary % skill bars) */}
      {tab === "manifest" && (
        <div className="space-y-3">
          {TELEMETRY_TABS.manifest.map((group, idx) => (
            <Motion.div
              key={group.group}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.14, delay: idx * 0.04 }}
              className="border-b border-term-border/60 pb-2.5 last:border-none"
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-term-active font-semibold">[{group.group}]</span>
                <span className="text-term-muted">{group.pkg}</span>
              </div>
              <div className="text-term-text leading-relaxed">
                {group.items.join("  •  ")}
              </div>
            </Motion.div>
          ))}
        </div>
      )}

      {/* Benchmarks View (Real verified numeric figures + btop sparklines) */}
      {tab === "metrics" && (
        <div className="divide-y divide-term-border/60">
          {TELEMETRY_TABS.metrics.map((m, idx) => (
            <Motion.div
              key={m.metric}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.14, delay: idx * 0.04 }}
              className="py-2 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-term-text truncate">{m.metric}</div>
                <div className="text-[11px] text-term-muted">{m.delta}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-term-active font-bold">{m.value}</div>
                <div className="text-[11px] text-term-secondary tracking-wider">
                  {m.spark}
                </div>
              </div>
            </Motion.div>
          ))}
        </div>
      )}

      {/* Active Roles Table */}
      <div className="pt-2 border-t border-term-border space-y-2">
        <div className="text-[11px] text-term-muted uppercase">
          # uptime &amp; active_roles
        </div>
        <div className="divide-y divide-term-border/50">
          {EXPERIENCE.map((exp) => (
            <div key={exp.id} className="py-1.5 flex items-baseline justify-between gap-3">
              <div className="min-w-0">
                <div className="text-term-text font-semibold truncate">{exp.role}</div>
                <div className="text-[11px] text-term-muted truncate">{exp.org}</div>
              </div>
              <span className="text-[11px] text-term-active shrink-0">{exp.period}</span>
            </div>
          ))}
          {ACTIVITIES.slice(0, 1).map((act) => (
            <div key={act.role} className="py-1.5 flex items-baseline justify-between gap-3">
              <div className="min-w-0">
                <div className="text-term-text font-semibold truncate">{act.role}</div>
                <div className="text-[11px] text-term-muted truncate">{act.org}</div>
              </div>
              <span className="text-[11px] text-term-secondary shrink-0">{act.period}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
