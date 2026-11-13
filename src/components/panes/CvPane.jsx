import { ACTIVITIES, CERTIFICATIONS, EXPERIENCE, PROFILE, PROJECTS, TELEMETRY_TABS } from "../../data/portfolioData";

export const CvPane = ({ onNavigate }) => {
  const researchProjects = PROJECTS.filter((p) => p.category === "research");

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Flat nvim-buffer CV View */}
      <div className="space-y-6 text-xs no-print max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-term-border pb-2.5">
          <div>
            <div>
              <span className="text-term-secondary">aeriel@arch-ai</span>
              <span className="text-term-muted">:</span>
              <span className="text-term-active">~</span>$ nvim ~/cv.md
            </div>
            <div className="text-[11px] text-term-warn mt-1">
              [masked] company name, unreleased ViT codename, and personal phone omitted.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={handlePrint}
              className="px-2.5 py-1 bg-term-active text-term-bg font-bold hover:opacity-90 transition-opacity"
            >
              [print / export masked pdf]
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="px-2.5 py-1 border border-term-border text-term-text hover:border-term-active hover:text-term-active transition-colors"
            >
              [request full cv]
            </button>
          </div>
        </div>

        {/* Header */}
        <section className="space-y-1.5 border-b border-term-border pb-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <h1 className="text-lg sm:text-xl font-bold text-term-text font-sans">
              # {PROFILE.name}
            </h1>
            <span className="text-term-muted">{PROFILE.location}</span>
          </div>
          <div className="text-term-active flex flex-wrap gap-x-4 gap-y-1">
            <span>{PROFILE.email}</span>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
              linkedin.com/in/aerielnathen
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
              github.com/atitiken
            </a>
          </div>
          <p className="text-term-text/90 leading-relaxed pt-1">{PROFILE.summary}</p>
        </section>

        {/* Education */}
        <section className="space-y-2 border-b border-term-border pb-4">
          <h2 className="text-term-active font-bold uppercase tracking-wider">## Education</h2>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <div>
              <span className="font-bold text-term-text">{PROFILE.education.institution}</span>
              <span className="text-term-secondary ml-2">| GPA: {PROFILE.education.gpa}</span>
              <div className="text-term-muted mt-0.5">{PROFILE.education.degree}</div>
            </div>
            <div className="sm:text-right text-[11px] text-term-muted shrink-0">
              <div>{PROFILE.education.location}</div>
              <div className="text-term-active">{PROFILE.education.period}</div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-3 border-b border-term-border pb-4">
          <h2 className="text-term-active font-bold uppercase tracking-wider">## Experience</h2>
          <div className="space-y-4">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="font-bold text-term-text">{exp.role}</span>
                    <span className="text-term-muted"> — {exp.org}</span>
                  </div>
                  <span className="text-[11px] text-term-active shrink-0">
                    {exp.period} • {exp.location}
                  </span>
                </div>
                <ul className="space-y-1 text-term-text/90 pl-2">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-term-muted shrink-0">-</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects & Research */}
        <section className="space-y-3 border-b border-term-border pb-4">
          <h2 className="text-term-active font-bold uppercase tracking-wider">
            ## Projects &amp; Research
          </h2>
          <div className="space-y-3">
            {researchProjects.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="font-bold text-term-text">
                    {proj.title}{" "}
                    <span className="text-term-warn font-normal text-[11px]">[{proj.badge}]</span>
                  </span>
                  <span className="text-[11px] text-term-muted">{proj.period}</span>
                </div>
                <p className="text-term-text/90 leading-relaxed pl-2">- {proj.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Activities */}
        <section className="space-y-3 border-b border-term-border pb-4">
          <h2 className="text-term-active font-bold uppercase tracking-wider">
            ## Activities &amp; Leadership
          </h2>
          <div className="space-y-2.5">
            {ACTIVITIES.map((act) => (
              <div key={act.role} className="space-y-0.5">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="font-bold text-term-text">
                    {act.role} <span className="text-term-muted font-normal">— {act.org}</span>
                  </span>
                  <span className="text-[11px] text-term-muted">{act.period}</span>
                </div>
                <p className="text-term-text/90 pl-2">- {act.details.join(" ")}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Certifications */}
        <section className="space-y-2 pb-2">
          <h2 className="text-term-active font-bold uppercase tracking-wider">
            ## Technical Skills, Certifications &amp; Languages
          </h2>
          <div className="space-y-1">
            {TELEMETRY_TABS.manifest.map((g) => (
              <div key={g.group}>
                <span className="text-term-secondary font-semibold">{g.group}: </span>
                <span className="text-term-text/90">{g.items.join(", ")}</span>
              </div>
            ))}
            <div>
              <span className="text-term-secondary font-semibold">kaggle_learn_2025: </span>
              <span className="text-term-text/90">
                {CERTIFICATIONS.map((c) => c.title).join("; ")}
              </span>
            </div>
            <div>
              <span className="text-term-secondary font-semibold">languages: </span>
              <span className="text-term-text/90">
                {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(" • ")}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Print-Only Academic CV Layout */}
      <div className="hidden print-only text-gray-900 text-[11px] leading-snug space-y-3">
        <div className="text-center border-b border-gray-400 pb-2">
          <h1 className="text-2xl font-bold tracking-tight">{PROFILE.name}</h1>
          <p className="text-xs text-gray-700 mt-0.5">
            {PROFILE.email} | linkedin.com/in/aerielnathen | github.com/atitiken | {PROFILE.location}
          </p>
        </div>

        <div>
          <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-0.5 mb-1">Summary</h2>
          <p>{PROFILE.summary}</p>
        </div>

        <div>
          <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-0.5 mb-1">Education</h2>
          <div className="flex justify-between font-semibold">
            <span>{PROFILE.education.institution} — GPA: {PROFILE.education.gpa}</span>
            <span>{PROFILE.education.period}</span>
          </div>
          <div className="italic">{PROFILE.education.degree}</div>
        </div>

        <div>
          <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-0.5 mb-1">Experience</h2>
          <div className="space-y-2">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-semibold">
                  <span>{exp.role} — {exp.org}</span>
                  <span>{exp.period}</span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-0.5 mb-1">
            Projects &amp; Research
          </h2>
          <div className="space-y-1.5">
            {researchProjects.map((p) => (
              <div key={p.id}>
                <div className="flex justify-between font-semibold">
                  <span>{p.title} ({p.badge})</span>
                  <span>{p.period}</span>
                </div>
                <p>{p.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-0.5 mb-1">
            Activities &amp; Leadership
          </h2>
          <div className="space-y-1">
            {ACTIVITIES.map((a) => (
              <div key={a.role}>
                <div className="flex justify-between font-semibold">
                  <span>{a.role}, {a.org}</span>
                  <span>{a.period}</span>
                </div>
                <p>{a.details.join(" ")}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-bold uppercase text-xs border-b border-gray-300 pb-0.5 mb-1">
            Skills &amp; Certifications
          </h2>
          <p>
            <strong>Kaggle Learn (2025):</strong> {CERTIFICATIONS.map((c) => c.title).join(", ")}
          </p>
          <p>
            <strong>Languages:</strong> {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(", ")}
          </p>
        </div>
      </div>
    </>
  );
};
