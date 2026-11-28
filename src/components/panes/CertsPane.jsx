import { useRef } from "react";
import { motion as Motion } from "framer-motion";
import { CERTIFICATIONS } from "../../data/portfolioData";

export const CertsPane = ({ selectedId, onSelectId }) => {
  const detailRef = useRef(null);
  const activeCert =
    CERTIFICATIONS.find((c) => c.id === selectedId) || CERTIFICATIONS[0];

  const handleSelect = (id) => {
    onSelectId(id);
    if (window.innerWidth < 1024) {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-3">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~/certs</span>$ ranger kaggle-2025/
          <span className="text-term-muted ml-3 hidden sm:inline">(j/k to navigate)</span>
        </div>
        <span className="text-term-muted">
          {CERTIFICATIONS.length} verified credentials
        </span>
      </div>

      {/* ranger 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-term-border divide-y lg:divide-y-0 lg:divide-x divide-term-border">
        {/* Left: Cert File Index */}
        <div className="lg:col-span-5 divide-y divide-term-border/60">
          {CERTIFICATIONS.map((cert, idx) => {
            const selected = activeCert.id === cert.id;
            const filename = `${String(idx + 1).padStart(2, "0")}_${cert.id}.${
              cert.image ? "webp" : "cert"
            }`;
            return (
              <button
                key={cert.id}
                type="button"
                data-selected-row={selected ? "true" : undefined}
                aria-current={selected ? "true" : undefined}
                onClick={() => handleSelect(cert.id)}
                className={`relative w-full min-h-[42px] px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
                  selected ? "bg-term-active/15" : "hover:bg-term-elevated"
                }`}
              >
                {selected && (
                  <Motion.span
                    layoutId="certs-ranger-cursor"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-term-active"
                  />
                )}
                <span className="relative z-10 font-sans text-sm font-semibold text-term-text truncate">
                  <span className="font-mono text-xs text-term-active mr-1" aria-hidden="true">
                    {selected ? ">" : " "}
                  </span>
                  {cert.title}
                </span>
                <span className="relative z-10 text-xs text-term-muted shrink-0">
                  {filename}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Image / Credential Preview */}
        <Motion.div
          ref={detailRef}
          key={activeCert.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14 }}
          className="lg:col-span-7 p-4 sm:p-5 bg-term-surface/50 space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-3">
            <div>
              <div className="text-xs text-term-active font-bold">
                {activeCert.issuer}
              </div>
              <h1 className="font-sans text-lg font-bold text-term-text">
                {activeCert.title}
              </h1>
            </div>

            <a
              href={activeCert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[34px] px-3 py-1.5 border border-term-active text-term-active hover:bg-term-active hover:text-term-bg transition-colors text-xs font-semibold"
            >
              [verify on kaggle ↗]
            </a>
          </div>

          <p className="font-sans text-sm text-term-text/95 leading-relaxed max-w-[68ch]">
            {activeCert.summary}
          </p>

          {activeCert.image ? (
            <div className="border border-term-border bg-term-bg p-2">
              <img
                src={activeCert.image}
                alt={`Kaggle Learn certificate: ${activeCert.title}`}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[380px] object-contain mx-auto brightness-[0.88] contrast-[0.96]"
              />
            </div>
          ) : (
            <div className="border border-term-border bg-term-bg p-4 space-y-2.5">
              <div className="text-xs text-term-active font-bold">
                [KAGGLE LEARN — VERIFIED COMPLETION (2025)]
              </div>
              <dl className="space-y-1.5 text-xs">
                <div className="flex gap-3">
                  <dt className="text-term-muted w-20 shrink-0">Course:</dt>
                  <dd className="text-term-text font-semibold">{activeCert.title}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-term-muted w-20 shrink-0">Holder:</dt>
                  <dd className="text-term-text">Aeriel Nathen</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-term-muted w-20 shrink-0">Status:</dt>
                  <dd className="text-term-secondary font-semibold">[VERIFIED]</dd>
                </div>
              </dl>
            </div>
          )}
        </Motion.div>
      </div>
    </div>
  );
};
