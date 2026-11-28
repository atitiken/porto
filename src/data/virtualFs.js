import {
  CERTIFICATIONS,
  DEVLOG_ENTRIES,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from "./portfolioData";
import { THEMES, THEME_ORDER } from "./themes";

export const WORKSPACES = [
  { id: "home", num: "1", keyHint: "1", label: "home", title: "Overview", path: "~" },
  { id: "devlog", num: "2", keyHint: "2", label: "devlog", title: "Devlog", path: "~/devlog" },
  { id: "projects", num: "3", keyHint: "3", label: "projects", title: "Projects", path: "~/projects" },
  { id: "cv", num: "4", keyHint: "4", label: "cv", title: "CV", path: "~/cv.md" },
  { id: "certs", num: "5", keyHint: "5", label: "certs", title: "Certs", path: "~/certs" },
  { id: "contact", num: "6", keyHint: "6", label: "contact", title: "Contact", path: "~/contact.sh" },
];

const VFS_DIRS = {
  "~": [
    { name: "README.md", type: "file" },
    { name: "cv.md", type: "file" },
    { name: "whoami.sh", type: "exec" },
    { name: "contact.sh", type: "exec" },
    { name: "devlog/", type: "dir" },
    { name: "projects/", type: "dir" },
    { name: "certs/", type: "dir" },
  ],
  "~/devlog": DEVLOG_ENTRIES.map((entry) => ({
    name: `${entry.id}.log`,
    type: "file",
  })),
  "~/projects": [
    ...PROJECTS.filter((p) => p.category !== "archive").map((p) => ({
      name: `${p.id}.md`,
      type: "file",
    })),
    { name: "archive/", type: "dir" },
  ],
  "~/projects/archive": PROJECTS.filter((p) => p.category === "archive").map((p) => ({
    name: `${p.id}.md`,
    type: "file",
  })),
  "~/certs": CERTIFICATIONS.map((c, idx) => ({
    name: `${String(idx + 1).padStart(2, "0")}_${c.id}.${c.image ? "webp" : "cert"}`,
    type: "file",
  })),
};

export const QUICK_COMMANDS = [
  "vit",
  "grep LiteLLM",
  "cat cv.md",
  "help",
];

export const ALL_COMMANDS = [
  "help",
  "whoami",
  "neofetch",
  "ls",
  "cd",
  "pwd",
  "tree",
  "cat",
  "open",
  "journalctl",
  "git log",
  "grep",
  "open cv",
  "printcv",
  "vit",
  "theme",
  "man",
  "uname",
  "history",
  "clear",
];

const JOURNALCTL_TAGS = ["AI/LLM", "CV/ML", "DATA/MLOPS", "SECURITY/GEO"];
const GREP_HINTS = ["FastMCP", "LiteLLM", "PyTorch", "EASE", "Tesseract"];

function normalizeHomePath(rawPath) {
  return rawPath.replace(/^\/home\/aeriel(?=\/|$)/, "~");
}

function resolveDir(cwd, rawTarget) {
  if (!rawTarget || rawTarget === "~" || rawTarget === "/") return "~";
  const normalized = normalizeHomePath(rawTarget.trim());
  const clean = normalized.replace(/\/+$/, "") || "~";
  if (clean === ".") return cwd;
  if (clean === "~") return "~";
  if (clean === "..") {
    if (cwd === "~/projects/archive") return "~/projects";
    return "~";
  }
  if (clean.startsWith("~/")) {
    return VFS_DIRS[clean] ? clean : null;
  }
  if (clean.startsWith("./")) {
    return resolveDir(cwd, clean.slice(2) || ".");
  }
  const candidate = cwd === "~" ? `~/${clean}` : `${cwd}/${clean}`;
  if (VFS_DIRS[candidate]) return candidate;
  if (VFS_DIRS[`~/${clean}`]) return `~/${clean}`;
  return null;
}

export function getAutocompleteSuggestions(input, cwd) {
  const trimmed = input.trimStart();
  if (!trimmed) return [];

  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) {
    return ALL_COMMANDS.filter((c) => c.startsWith(parts[0].toLowerCase()));
  }

  const cmd = parts[0].toLowerCase();
  const rawArg = parts[parts.length - 1];
  const arg = rawArg.toLowerCase();

  if (cmd === "git") {
    return "log".startsWith(arg) ? ["git log"] : [];
  }

  if (cmd === "theme") {
    return THEME_ORDER.filter((t) => t.startsWith(arg)).map((t) => `theme ${t}`);
  }

  if (cmd === "journalctl") {
    return JOURNALCTL_TAGS.filter((t) => t.toLowerCase().startsWith(arg)).map(
      (t) => `journalctl ${t}`
    );
  }

  if (cmd === "grep") {
    return GREP_HINTS.filter((h) => h.toLowerCase().startsWith(arg)).map((h) => `grep ${h}`);
  }

  if (cmd === "cd" || cmd === "ls" || cmd === "cat" || cmd === "open") {
    const slashIdx = rawArg.lastIndexOf("/");
    let targetDir = cwd;
    let prefix = "";
    let leafQuery = arg;

    if (slashIdx !== -1) {
      prefix = rawArg.slice(0, slashIdx + 1);
      leafQuery = rawArg.slice(slashIdx + 1).toLowerCase();
      const resolved = resolveDir(cwd, prefix || "~");
      if (!resolved) return [];
      targetDir = resolved;
    }

    let entries = VFS_DIRS[targetDir] || VFS_DIRS["~"];
    if (cmd === "cd") {
      entries = entries.filter((e) => e.type === "dir");
    } else if (cmd === "ls") {
      entries = [
        ...entries.filter((e) => e.type === "dir"),
        ...entries.filter((e) => e.type !== "dir"),
      ];
    }

    const matches = entries
      .map((e) => e.name)
      .filter((name) => name.toLowerCase().startsWith(leafQuery))
      .map((m) => `${cmd} ${prefix}${m}`);

    if (cmd === "open" && !prefix) {
      const special = ["open cv", "open resume"].filter((s) =>
        s.startsWith(`open ${arg}`)
      );
      return [...new Set([...special, ...matches])];
    }

    return matches;
  }

  return [];
}

export function executeTerminalCommand(rawInput, context) {
  const {
    cwd,
    themeId,
    history,
    setCwd,
    setWorkspace,
    setSelectedProjectId,
    setProjectCategory,
    setSelectedDevlogId,
    setDevlogFilter,
    setSelectedCertId,
    setShowVisualizer,
    setThemeId,
    triggerPrintCv,
  } = context;

  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const [rawCmd, ...rest] = trimmed.split(/\s+/);
  const cmd = rawCmd.toLowerCase();
  const argStr = rest.join(" ").trim();
  const argLower = argStr.toLowerCase();

  if (cmd === "./contact.sh" || cmd === "contact.sh") {
    setWorkspace("contact", "~");
    return { lines: [{ type: "success", text: "executed ./contact.sh --interactive" }] };
  }

  if (cmd === "./whoami.sh" || cmd === "whoami.sh") {
    setWorkspace("home", "~");
    return {
      lines: [
        { type: "accent", text: `${PROFILE.name} — ${PROFILE.role}` },
        { type: "text", text: `Education: ${PROFILE.education.institution} (Expected S.Kom. '27, GPA ${PROFILE.education.gpa})` },
        { type: "text", text: "Focus: Custom Vision Transformers, Knowledge Distillation & On-Prem Agentic AI" },
      ],
    };
  }

  if (cmd === "clear" || cmd === "cls") {
    return { clear: true };
  }

  if (cmd === "help" || cmd === "?") {
    return {
      lines: [
        { type: "accent", text: "aeriel@arch-ai — tmux / shell reference" },
        { type: "text", text: "  keys: [1-6] switch window   [j/k] move row   [z] zoom   [/] cli" },
        { type: "text", text: "  whoami | neofetch      focus profile overview & telemetry" },
        { type: "text", text: "  journalctl [tag]       open 2025–2026 devlog (AI/LLM, CV/ML, DATA/MLOPS, SECURITY/GEO)" },
        { type: "text", text: "  ls [dir] | tree        inspect virtual filesystem (~/projects, ~/devlog, ~/certs)" },
        { type: "text", text: "  cd <dir> | cat <file>  navigate & inspect cv.md, 2026-09.log, proposed-cv-model.md" },
        { type: "text", text: "  vit                    open 4-stage Proposed Computer Vision Model diagram" },
        { type: "text", text: "  grep <keyword>         search across devlogs, projects, certs & cv.md" },
        { type: "text", text: "  open cv | printcv      view masked CV or trigger clean A4 print PDF" },
        { type: "text", text: "  theme [name]           cycle or set preset: carbon | mono | tty" },
      ],
    };
  }

  if (cmd === "pwd") {
    return { lines: [{ type: "success", text: cwd.replace("~", "/home/aeriel") }] };
  }

  if (cmd === "uname") {
    return {
      lines: [
        {
          type: "text",
          text: "Linux arch-ai 6.12.9-zen1-1-ZEN #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux",
        },
      ],
    };
  }

  if (cmd === "whoami" || cmd === "neofetch") {
    setWorkspace("home", "~");
    return {
      lines: [
        { type: "accent", text: `${PROFILE.name} — ${PROFILE.role}` },
        { type: "text", text: `Education: ${PROFILE.education.institution} (Expected S.Kom. '27, GPA ${PROFILE.education.gpa})` },
        { type: "text", text: "Focus: Custom Vision Transformers, Knowledge Distillation & On-Prem Agentic AI" },
      ],
    };
  }

  if (cmd === "vit" || cmd === "visualizer") {
    setWorkspace("projects", "~/projects");
    setProjectCategory("all");
    setSelectedProjectId("proposed-cv-model");
    setShowVisualizer(true);
    return {
      lines: [
        { type: "success", text: "Opened 4-stage pipeline diagram: Proposed Computer Vision Model (~9.60M Tiny)." },
      ],
    };
  }

  if (cmd === "open" && (argLower === "cv" || argLower === "resume")) {
    setWorkspace("cv", "~");
    return { lines: [{ type: "success", text: "Opened ~/cv.md (public-safe masked version)." }] };
  }

  if (cmd === "printcv") {
    setWorkspace("cv", "~");
    setTimeout(() => triggerPrintCv(), 150);
    return { lines: [{ type: "success", text: "Preparing clean print layout for masked CV..." }] };
  }

  if (cmd === "journalctl" || (cmd === "git" && argLower.startsWith("log"))) {
    setWorkspace("devlog", "~/devlog");
    const tagMap = {
      ai: "AI/LLM",
      llm: "AI/LLM",
      "ai/llm": "AI/LLM",
      cv: "CV/ML",
      ml: "CV/ML",
      "cv/ml": "CV/ML",
      data: "DATA/MLOPS",
      mlops: "DATA/MLOPS",
      "data/mlops": "DATA/MLOPS",
      geo: "SECURITY/GEO",
      security: "SECURITY/GEO",
      "security/geo": "SECURITY/GEO",
    };
    const normalizedTagInput = (cmd === "git" ? argLower.replace(/^log\s*/, "") : argLower)
      .replace(/^.*--tag=/, "")
      .trim();
    const matchedTag = tagMap[normalizedTagInput];
    if (matchedTag) {
      setDevlogFilter(matchedTag);
      return { lines: [{ type: "success", text: `journalctl --unit=aeriel-devlog --tag=${matchedTag}` }] };
    }
    setDevlogFilter("ALL");
    return { lines: [{ type: "success", text: "Loaded 2025–2026 chronological devlog (11 entries)." }] };
  }

  if (cmd === "theme") {
    if (!argLower) {
      const nextIdx = (THEME_ORDER.indexOf(themeId) + 1) % THEME_ORDER.length;
      const next = THEME_ORDER[nextIdx];
      setThemeId(next);
      return { lines: [{ type: "success", text: `palette -> ${THEMES[next].label} (${next})` }] };
    }
    if (THEMES[argLower]) {
      setThemeId(argLower);
      return { lines: [{ type: "success", text: `palette -> ${THEMES[argLower].label} (${argLower})` }] };
    }
    return {
      lines: [
        { type: "warn", text: `Unknown preset "${argStr}". Available: ${THEME_ORDER.join(" | ")}` },
      ],
    };
  }

  if (cmd === "ls") {
    const targetDir = argStr ? resolveDir(cwd, argStr) : cwd;
    if (!targetDir) {
      return { lines: [{ type: "warn", text: `ls: cannot access '${argStr}': No such file or directory` }] };
    }
    const items = VFS_DIRS[targetDir] || [];
    return {
      lines: [
        { type: "muted", text: `total ${items.length} (${targetDir})` },
        ...items.map((item) => ({
          type: item.type === "dir" ? "accent" : item.type === "exec" ? "success" : "text",
          text: `${item.type === "dir" ? "drwxr-xr-x" : item.type === "exec" ? "-rwxr-xr-x" : "-rw-r--r--"}  aeriel  ${item.name}`,
        })),
      ],
    };
  }

  if (cmd === "tree") {
    return {
      lines: [
        { type: "accent", text: "/home/aeriel" },
        { type: "text", text: "├── README.md" },
        { type: "text", text: "├── cv.md" },
        { type: "text", text: "├── contact.sh" },
        { type: "accent", text: "├── devlog/ (2025-h1 .. 2026-11)" },
        { type: "accent", text: "├── projects/ (research, enterprise, archive/)" },
        { type: "accent", text: `└── certs/ (${CERTIFICATIONS.length}x Kaggle Learn 2025)` },
      ],
    };
  }

  if (cmd === "cd") {
    const targetDir = resolveDir(cwd, argStr || "~");
    if (!targetDir) {
      return { lines: [{ type: "warn", text: `cd: ${argStr}: No such directory` }] };
    }
    setCwd(targetDir);
    if (targetDir === "~") setWorkspace("home", "~");
    if (targetDir === "~/devlog") setWorkspace("devlog", "~/devlog");
    if (targetDir.startsWith("~/projects")) {
      setWorkspace("projects", targetDir);
      setProjectCategory(targetDir.endsWith("/archive") ? "archive" : "all");
    }
    if (targetDir === "~/certs") setWorkspace("certs", "~/certs");
    return { lines: [{ type: "success", text: `cwd -> ${targetDir}` }] };
  }

  if (cmd === "cat" || cmd === "open") {
    if (!argLower) {
      return { lines: [{ type: "warn", text: `Usage: ${cmd} <filename>` }] };
    }
    const normalizedArg = normalizeHomePath(argLower)
      .replace(/^\.\//, "")
      .replace(/^(?:~\/)?(?:devlog|projects\/archive|projects|certs)\//, "");
    const cleanName = normalizedArg.replace(/\.(md|log|sh|png|webp|cert)$/, "");

    if (cleanName === "cv" || cleanName === "resume") {
      setWorkspace("cv", "~");
      return { lines: [{ type: "success", text: "cat ~/cv.md" }] };
    }
    if (cleanName === "readme" || cleanName === "whoami") {
      setWorkspace("home", "~");
      return { lines: [{ type: "success", text: "focused ~/README.md" }] };
    }
    if (cleanName === "contact") {
      setWorkspace("contact", "~");
      return { lines: [{ type: "success", text: "opened ~/contact.sh" }] };
    }
    if (cleanName === "certs" || cleanName === "kaggle") {
      setWorkspace("certs", "~/certs");
      return { lines: [{ type: "success", text: `opened ~/certs/ (${CERTIFICATIONS.length} certifications)` }] };
    }

    const matchedCert = CERTIFICATIONS.find((c, idx) => {
      const prefixed = `${String(idx + 1).padStart(2, "0")}_${c.id}`;
      return c.id === cleanName || prefixed === cleanName;
    });
    if (matchedCert) {
      setWorkspace("certs", "~/certs");
      setSelectedCertId?.(matchedCert.id);
      return {
        lines: [
          { type: "success", text: `${matchedCert.title} — ${matchedCert.issuer}` },
          { type: "text", text: matchedCert.summary },
        ],
      };
    }

    const matchedLog = DEVLOG_ENTRIES.find((d) => d.id === cleanName);
    if (matchedLog) {
      setWorkspace("devlog", "~/devlog");
      setDevlogFilter("ALL");
      setSelectedDevlogId(matchedLog.id);
      return {
        lines: [
          { type: "success", text: `[${matchedLog.date}] ${matchedLog.title}` },
          { type: "text", text: matchedLog.summary },
        ],
      };
    }

    const matchedProject =
      PROJECTS.find((p) => p.id === cleanName) ||
      (cleanName.length >= 2
        ? PROJECTS.find((p) => p.title.toLowerCase().includes(cleanName))
        : null);
    if (matchedProject) {
      const isArchive = matchedProject.category === "archive";
      setWorkspace("projects", isArchive ? "~/projects/archive" : "~/projects");
      setProjectCategory(isArchive ? "archive" : "all");
      setSelectedProjectId(matchedProject.id);
      return {
        lines: [
          { type: "success", text: `${matchedProject.title} (${matchedProject.period})` },
          { type: "text", text: matchedProject.summary },
        ],
      };
    }

    return { lines: [{ type: "warn", text: `${cmd}: ${argStr}: No such file` }] };
  }

  if (cmd === "grep") {
    if (!argLower) {
      return { lines: [{ type: "warn", text: "Usage: grep <keyword> (e.g. grep FastMCP, grep LiteLLM, grep PyTorch)" }] };
    }
    const projectHits = PROJECTS.filter((p) =>
      `${p.id} ${p.category} ${p.badge} ${p.period} ${p.title} ${p.subtitle} ${p.summary} ${p.architecture} ${p.stack.join(" ")} ${p.metrics.join(" ")}`
        .toLowerCase()
        .includes(argLower)
    );
    const logHits = DEVLOG_ENTRIES.filter((d) =>
      `${d.id} ${d.hash} ${d.date} ${d.context} ${d.categories.join(" ")} ${d.title} ${d.summary} ${d.bullets.join(" ")} ${d.metrics.join(" ")}`
        .toLowerCase()
        .includes(argLower)
    );
    const certHits = CERTIFICATIONS.filter((c) =>
      `${c.id} ${c.title} ${c.issuer} ${c.summary}`.toLowerCase().includes(argLower)
    );
    const cvHit = `${PROFILE.education.institution} ${PROFILE.education.degree} ${PROFILE.education.gpa} ${PROFILE.neofetch.map((n) => `${n.key} ${n.value}`).join(" ")} ${EXPERIENCE.map((e) => `${e.role} ${e.org} ${e.highlights.join(" ")}`).join(" ")}`
      .toLowerCase()
      .includes(argLower);

    if (projectHits.length === 0 && logHits.length === 0 && certHits.length === 0 && !cvHit) {
      return { lines: [{ type: "muted", text: `grep: 0 matches for "${argStr}"` }] };
    }

    return {
      lines: [
        {
          type: "accent",
          text: `grep "${argStr}" -> ${projectHits.length} project(s), ${logHits.length} devlog(s), ${certHits.length} cert(s)${cvHit ? ", + ~/cv.md" : ""}`,
        },
        ...projectHits.map((p) => ({
          type: "success",
          text: `  ~/projects/${p.category === "archive" ? "archive/" : ""}${p.id}.md :: ${p.title}`,
        })),
        ...logHits.map((d) => ({ type: "text", text: `  ~/devlog/${d.id}.log :: [${d.date}] ${d.title}` })),
        ...certHits.map((c) => ({
          type: "text",
          text: `  ~/certs/${String(CERTIFICATIONS.indexOf(c) + 1).padStart(2, "0")}_${c.id}.${c.image ? "webp" : "cert"} :: ${c.title}`,
        })),
        ...(cvHit ? [{ type: "muted", text: `  ~/cv.md :: Education & Experience matched "${argStr}"` }] : []),
      ],
    };
  }

  if (cmd === "man") {
    return {
      lines: [
        { type: "accent", text: "AERIEL(1)                 AI Research Engineer Manual                 AERIEL(1)" },
        { type: "text", text: "NAME: Aeriel Nathen — Binus CS Undergraduate (Expected S.Kom. '27, GPA 3.73), Published Author (ICCSCI/ISRITI)" },
        { type: "text", text: "SYNOPSIS: Custom Vision Transformers, Production Clinical AI, On-Prem FastMCP/RAG" },
        { type: "text", text: "PRIVACY: Confidential org identifiers & unreleased ViT codename masked for public web." },
      ],
    };
  }

  if (cmd === "history") {
    if (history.length === 0) {
      return { lines: [{ type: "muted", text: "(history empty)" }] };
    }
    return {
      lines: history.slice(-10).map((item, idx) => ({
        type: "text",
        text: `  ${String(idx + 1).padStart(2, " ")}  ${item}`,
      })),
    };
  }

  if (cmd === "echo") {
    return { lines: [{ type: "text", text: argStr }] };
  }

  return {
    lines: [
      { type: "warn", text: `zsh: command not found: ${rawCmd}. Type 'help' or press [1-6].` },
    ],
  };
}
