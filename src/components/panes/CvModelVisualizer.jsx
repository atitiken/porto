import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { CV_MODEL_STAGES } from "../../data/portfolioData";

export const CvModelVisualizer = () => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const stage = CV_MODEL_STAGES[activeStageIdx];

  return (
    <div className="border border-term-active/60 bg-term-surface p-4 space-y-3.5 text-xs">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2.5">
        <span className="text-term-active font-bold">
          [4-STAGE PIPELINE :: PROPOSED COMPUTER VISION MODEL]
        </span>
        <span className="text-xs text-term-warn">
          [masked: codename &amp; proprietary layers hidden]
        </span>
      </div>

      {/* Sharp ASCII-style Stage Selector */}
      <div
        role="tablist"
        aria-label="Vision Transformer architecture stages"
        className="grid grid-cols-1 sm:grid-cols-4 border border-term-border divide-y sm:divide-y-0 sm:divide-x divide-term-border"
      >
        {CV_MODEL_STAGES.map((item, idx) => {
          const isActive = idx === activeStageIdx;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveStageIdx(idx)}
              className={`p-3 text-left transition-colors ${
                isActive
                  ? "bg-term-active text-term-bg"
                  : "bg-term-bg hover:bg-term-elevated text-term-text"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold">STAGE_{item.step}</span>
                {idx < CV_MODEL_STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`term-flow ${isActive ? "text-term-bg" : "text-term-muted"}`}
                  >
                    ──▶
                  </span>
                )}
              </div>
              <div className="font-sans text-xs font-semibold leading-snug">{item.name}</div>
            </button>
          );
        })}
      </div>

      {/* Stage Stdout Inspection */}
      <Motion.div
        key={stage.id}
        role="tabpanel"
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.14 }}
        className="space-y-2 pt-1"
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-term-secondary font-bold">
            &gt; [{stage.step}] {stage.name}
          </span>
          <code className="text-xs text-term-active">{stage.shape}</code>
        </div>
        <p className="font-sans text-sm text-term-text leading-relaxed max-w-[68ch]">
          {stage.summary}
        </p>
        <div className="text-xs text-term-muted">
          specs: {stage.specs.join("  |  ")}
        </div>
      </Motion.div>
    </div>
  );
};
