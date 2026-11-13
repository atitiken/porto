import { motion as Motion } from "framer-motion";
import { CERTIFICATIONS } from "../../data/portfolioData";

export const CertsPane = ({ selectedId, onSelectId }) => {
  const activeCert =
    CERTIFICATIONS.find((c) => c.id === selectedId) || CERTIFICATIONS[0];

  return (
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2.5">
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
        <div className="lg:col-span-5 divide-y divide-term-border/50">
          {CERTIFICATIONS.map((cert, idx) => {
            const selected = activeCert.id === cert.id;
            const filename = `${String(idx + 1).padStart(2, "0")}_${cert.id}.${
              cert.image ? "png" : "cert"
            }`;
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectId(cert.id)}
                className={`relative w-full px-3 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
                  selected ? "text-term-bg font-bold" : "hover:bg-term-elevated text-term-text"
                }`}
              >
                {selected && (
                  <Motion.span
                    layoutId="certs-ranger-cursor"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute inset-0 bg-term-active"
                  />
                )}
                <span className="relative z-10 truncate">
                  {selected ? "> " : "  "}
                  {cert.title}
                </span>
                <span
                  className={`relative z-10 text-[10px] shrink-0 ${
                    selected ? "text-term-bg/85" : "text-term-muted"
                  }`}
                >
                  {filename}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Image / Credential Preview */}
        <Motion.div
          key={activeCert.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14 }}
          className="lg:col-span-7 p-4 bg-term-surface/50 space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-term-border pb-2.5">
            <div>
              <div className="text-[11px] text-term-active font-bold">
                {activeCert.issuer}
              </div>
              <h2 className="text-base font-bold text-term-text font-sans">
                {activeCert.title}
              </h2>
            </div>

            <a
              href={activeCert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-term-active text-term-active hover:bg-term-active hover:text-term-bg transition-colors text-[11px] font-semibold"
            >
              [verify on kaggle ↗]
            </a>
          </div>

          <p className="text-term-text/90 leading-relaxed">{activeCert.summary}</p>

          {activeCert.image ? (
            <div className="border border-term-border bg-black">
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="w-full max-h-[360px] object-contain mx-auto"
              />
            </div>
          ) : (
            <pre className="border border-term-border bg-term-bg p-4 text-[11px] text-term-muted overflow-x-auto leading-relaxed">
{`┌──────────────────────────────────────────────────┐
│  KAGGLE LEARN — VERIFIED COMPLETION (2025)       │
├──────────────────────────────────────────────────┤
│  Course: ${activeCert.title.padEnd(40, " ")}│
│  Holder: Aeriel Nathen                           │
│  Status: [VERIFIED]                              │
└──────────────────────────────────────────────────┘`}
            </pre>
          )}
        </Motion.div>
      </div>
    </div>
  );
};
