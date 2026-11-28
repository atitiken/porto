import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { BootSequence } from "./components/BootSequence";
import { TiledPane } from "./components/TiledPane";
import { TmuxStatusBar } from "./components/TmuxStatusBar";
import { TopBar } from "./components/TopBar";
import { NeofetchPane } from "./components/panes/NeofetchPane";
import { TelemetryPane } from "./components/panes/TelemetryPane";
import { filterDevlogEntries, filterProjects } from "./data/filters";
import { CERTIFICATIONS, DEVLOG_ENTRIES, PROJECTS } from "./data/portfolioData";
import { THEMES, THEME_ORDER, THEME_STORAGE_KEY, getInitialThemeId } from "./data/themes";
import { WORKSPACES, executeTerminalCommand } from "./data/virtualFs";

const DevlogPane = lazy(() =>
  import("./components/panes/DevlogPane").then((m) => ({ default: m.DevlogPane }))
);
const ProjectsPane = lazy(() =>
  import("./components/panes/ProjectsPane").then((m) => ({ default: m.ProjectsPane }))
);
const CvPane = lazy(() =>
  import("./components/panes/CvPane").then((m) => ({ default: m.CvPane }))
);
const CertsPane = lazy(() =>
  import("./components/panes/CertsPane").then((m) => ({ default: m.CertsPane }))
);
const ContactPane = lazy(() =>
  import("./components/panes/ContactPane").then((m) => ({ default: m.ContactPane }))
);

const BOOT_SESSION_KEY = "aeriel-booted";
const VALID_WORKSPACES = new Set(WORKSPACES.map((w) => w.id));

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  if (!raw) return { workspace: "home", itemId: null };
  const [ws, itemId] = raw.split("/");
  if (VALID_WORKSPACES.has(ws)) {
    return { workspace: ws, itemId: itemId || null };
  }
  return { workspace: "home", itemId: null };
}

function shouldSkipBoot() {
  try {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
    if (window.sessionStorage.getItem(BOOT_SESSION_KEY) === "1") return true;
  } catch {
    // ignore storage access restrictions
  }
  return false;
}

function getDefaultCwd(wsId) {
  const meta = WORKSPACES.find((w) => w.id === wsId);
  if (!meta) return "~";
  return meta.path === "~/cv.md" || meta.path === "~/contact.sh" ? "~" : meta.path;
}

export function App() {
  const initialRoute = parseHashRoute();

  const [booted, setBooted] = useState(() => shouldSkipBoot());
  const [themeId, setThemeId] = useState(() => getInitialThemeId());
  const [workspace, setWorkspace] = useState(initialRoute.workspace);
  const [cwd, setCwd] = useState(() => getDefaultCwd(initialRoute.workspace));
  const [focusedPane, setFocusedPane] = useState(
    initialRoute.workspace === "home" ? "neofetch" : initialRoute.workspace
  );
  const [maximizedPane, setMaximizedPane] = useState(null);

  const [devlogFilter, setDevlogFilter] = useState("ALL");
  const [devlogQuery, setDevlogQuery] = useState("");
  const [selectedDevlogId, setSelectedDevlogId] = useState(() => {
    if (
      initialRoute.workspace === "devlog" &&
      initialRoute.itemId &&
      DEVLOG_ENTRIES.some((d) => d.id === initialRoute.itemId)
    ) {
      return initialRoute.itemId;
    }
    return DEVLOG_ENTRIES[0].id;
  });

  const [projectCategory, setProjectCategory] = useState(() => {
    if (initialRoute.workspace === "projects" && initialRoute.itemId) {
      const matched = PROJECTS.find((p) => p.id === initialRoute.itemId);
      if (matched?.category === "archive") return "archive";
    }
    return "all";
  });
  const [selectedProjectId, setSelectedProjectId] = useState(() => {
    if (
      initialRoute.workspace === "projects" &&
      initialRoute.itemId &&
      PROJECTS.some((p) => p.id === initialRoute.itemId)
    ) {
      return initialRoute.itemId;
    }
    return PROJECTS[0].id;
  });
  const [showVisualizer, setShowVisualizer] = useState(false);

  const [selectedCertId, setSelectedCertId] = useState(() => {
    if (
      initialRoute.workspace === "certs" &&
      initialRoute.itemId &&
      CERTIFICATIONS.some((c) => c.id === initialRoute.itemId)
    ) {
      return initialRoute.itemId;
    }
    return CERTIFICATIONS[0].id;
  });

  const [cliOutput, setCliOutput] = useState([]);
  const [cliDrawerOpen, setCliDrawerOpen] = useState(false);
  const cliInputRef = useRef(null);

  const handleCompleteBoot = useCallback(() => {
    setBooted(true);
    try {
      window.sessionStorage.setItem(BOOT_SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
  }, []);

  // Sync CSS variables & persist theme
  useEffect(() => {
    const theme = THEMES[themeId] || THEMES.carbon;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme.id);
    Object.entries(theme.vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
      // ignore storage errors
    }
  }, [themeId]);

  // Sync workspace + selected item to URL hash for deep links & Back/Forward
  useEffect(() => {
    let nextHash = `#${workspace}`;
    if (workspace === "devlog" && selectedDevlogId) nextHash = `#devlog/${selectedDevlogId}`;
    else if (workspace === "projects" && selectedProjectId) nextHash = `#projects/${selectedProjectId}`;
    else if (workspace === "certs" && selectedCertId) nextHash = `#certs/${selectedCertId}`;

    if (window.location.hash !== nextHash) {
      if (!window.location.hash && workspace === "home") return;
      window.history.replaceState(null, "", nextHash);
    }
  }, [workspace, selectedDevlogId, selectedProjectId, selectedCertId]);

  useEffect(() => {
    const onHashChange = () => {
      const route = parseHashRoute();
      setWorkspace(route.workspace);
      setMaximizedPane(null);
      setCwd(getDefaultCwd(route.workspace));
      setFocusedPane(route.workspace === "home" ? "neofetch" : route.workspace);
      if (route.workspace === "devlog" && route.itemId && DEVLOG_ENTRIES.some((d) => d.id === route.itemId)) {
        setSelectedDevlogId(route.itemId);
      } else if (route.workspace === "projects" && route.itemId) {
        const proj = PROJECTS.find((p) => p.id === route.itemId);
        if (proj) {
          setSelectedProjectId(proj.id);
          if (proj.category === "archive") setProjectCategory("archive");
        }
      } else if (route.workspace === "certs" && route.itemId && CERTIFICATIONS.some((c) => c.id === route.itemId)) {
        setSelectedCertId(route.itemId);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleSelectWorkspace = useCallback((wsId, customCwd) => {
    setWorkspace(wsId);
    setMaximizedPane(null);
    setCwd(customCwd || getDefaultCwd(wsId));
    setFocusedPane(wsId === "home" ? "neofetch" : wsId);
    const nextHash = `#${wsId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }
  }, []);

  // Global vim/tmux keyboard navigation (never hijacks ArrowUp/ArrowDown page scroll)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!booted) return;

      const tag = document.activeElement?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA";

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        cliInputRef.current?.focus();
        return;
      }

      if (isTyping) {
        if (e.key === "Escape") {
          document.activeElement?.blur();
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Escape") {
        if (cliDrawerOpen) {
          setCliDrawerOpen(false);
          return;
        }
        if (maximizedPane) {
          setMaximizedPane(null);
          return;
        }
      }

      if (e.key === "/") {
        e.preventDefault();
        cliInputRef.current?.focus();
        return;
      }

      // 1-6 switch tmux windows (1:home .. 6:contact)
      const idx = Number(e.key) - 1;
      if (!Number.isNaN(idx) && idx >= 0 && idx < WORKSPACES.length) {
        handleSelectWorkspace(WORKSPACES[idx].id);
        return;
      }

      // z toggles zoom on home (desktop xl+)
      if (e.key.toLowerCase() === "z" && workspace === "home" && window.innerWidth >= 1280) {
        setMaximizedPane((prev) => (prev ? null : focusedPane));
        return;
      }

      // j/k vim row selection in list panes (Arrow keys stay free for native scroll)
      if (e.key === "j" || e.key === "k") {
        const delta = e.key === "j" ? 1 : -1;

        if (workspace === "devlog") {
          e.preventDefault();
          const list = filterDevlogEntries(DEVLOG_ENTRIES, devlogFilter, devlogQuery);
          if (list.length === 0) return;
          const cur = Math.max(0, list.findIndex((d) => d.id === selectedDevlogId));
          const next = (cur + delta + list.length) % list.length;
          setSelectedDevlogId(list[next].id);
        } else if (workspace === "projects") {
          e.preventDefault();
          const list = filterProjects(PROJECTS, projectCategory);
          if (list.length === 0) return;
          const cur = Math.max(0, list.findIndex((p) => p.id === selectedProjectId));
          const next = (cur + delta + list.length) % list.length;
          setSelectedProjectId(list[next].id);
        } else if (workspace === "certs") {
          e.preventDefault();
          const cur = Math.max(0, CERTIFICATIONS.findIndex((c) => c.id === selectedCertId));
          const next = (cur + delta + CERTIFICATIONS.length) % CERTIFICATIONS.length;
          setSelectedCertId(CERTIFICATIONS[next].id);
        }

        requestAnimationFrame(() => {
          document
            .querySelector('[data-selected-row="true"]')
            ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    booted,
    workspace,
    focusedPane,
    maximizedPane,
    cliDrawerOpen,
    devlogFilter,
    devlogQuery,
    selectedDevlogId,
    projectCategory,
    selectedProjectId,
    selectedCertId,
    handleSelectWorkspace,
  ]);

  const handleCycleTheme = () => {
    const nextIdx = (THEME_ORDER.indexOf(themeId) + 1) % THEME_ORDER.length;
    setThemeId(THEME_ORDER[nextIdx]);
  };

  const handleToggleMaximize = (paneId) => {
    setMaximizedPane((prev) => (prev === paneId ? null : paneId));
  };

  const handleRunCommand = (rawCmd, historySnapshot = []) => {
    const res = executeTerminalCommand(rawCmd, {
      cwd,
      themeId,
      history: historySnapshot,
      setCwd,
      setWorkspace: handleSelectWorkspace,
      setSelectedProjectId,
      setProjectCategory,
      setSelectedDevlogId,
      setDevlogFilter,
      setSelectedCertId,
      setShowVisualizer,
      setThemeId,
      triggerPrintCv: () => window.print(),
    });

    if (res?.clear) {
      setCliOutput([]);
      return res;
    }

    if (res?.lines?.length) {
      setCliOutput((prev) => [...prev.slice(-14), { cmd: rawCmd, cwd, lines: res.lines }]);
    }

    return res;
  };

  const paneFallback = (
    <div className="p-6 text-xs text-term-muted font-mono">loading pane...</div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-term-bg text-term-text relative">
        <div className="crt-overlay fixed inset-0 pointer-events-none z-20 no-print" aria-hidden="true" />

        <AnimatePresence>
          {!booted && <BootSequence onComplete={handleCompleteBoot} />}
        </AnimatePresence>

        <TopBar
          workspace={workspace}
          onSelectWorkspace={handleSelectWorkspace}
          themeId={themeId}
          onCycleTheme={handleCycleTheme}
          onFocusCli={() => cliInputRef.current?.focus()}
        />

        {/* Edge-to-Edge Full-Bleed tmux Split Grid */}
        <main className="flex-1 flex flex-col w-full">
          {workspace === "home" && (
            <div className="grid grid-cols-1 xl:grid-cols-12 flex-1">
              {maximizedPane !== "telemetry" && (
                <TiledPane
                  id="neofetch"
                  title="1:overview"
                  path="~/README.md"
                  badge="neofetch"
                  isFocused={focusedPane === "neofetch"}
                  onFocus={setFocusedPane}
                  isMaximized={maximizedPane === "neofetch"}
                  onToggleMaximize={handleToggleMaximize}
                  className={maximizedPane === "neofetch" ? "xl:col-span-12" : "xl:col-span-7"}
                >
                  <NeofetchPane
                    themeId={themeId}
                    onNavigate={handleSelectWorkspace}
                    onRunCommand={(cmd) => handleRunCommand(cmd, [])}
                  />
                </TiledPane>
              )}

              {maximizedPane !== "neofetch" && (
                <TiledPane
                  id="telemetry"
                  title="stack & metrics"
                  path="/proc/ai-env"
                  badge="btop"
                  isFocused={focusedPane === "telemetry"}
                  onFocus={setFocusedPane}
                  isMaximized={maximizedPane === "telemetry"}
                  onToggleMaximize={handleToggleMaximize}
                  className={maximizedPane === "telemetry" ? "xl:col-span-12" : "xl:col-span-5"}
                >
                  <TelemetryPane />
                </TiledPane>
              )}
            </div>
          )}

          <Suspense fallback={paneFallback}>
            {workspace === "devlog" && (
              <TiledPane
                id="devlog"
                title="2:devlog"
                path="~/devlog"
                badge="journalctl • 2025–2026"
                isFocused={focusedPane === "devlog"}
                onFocus={setFocusedPane}
                className="flex-1"
              >
                <DevlogPane
                  activeFilter={devlogFilter}
                  onChangeFilter={setDevlogFilter}
                  query={devlogQuery}
                  onChangeQuery={setDevlogQuery}
                  selectedId={selectedDevlogId}
                  onSelectId={setSelectedDevlogId}
                />
              </TiledPane>
            )}

            {workspace === "projects" && (
              <TiledPane
                id="projects"
                title="3:projects"
                path="~/projects"
                badge="ranger • Research + Prod"
                isFocused={focusedPane === "projects"}
                onFocus={setFocusedPane}
                className="flex-1"
              >
                <ProjectsPane
                  category={projectCategory}
                  onChangeCategory={setProjectCategory}
                  selectedId={selectedProjectId}
                  onSelectProject={setSelectedProjectId}
                  showVisualizer={showVisualizer}
                  onToggleVisualizer={() => setShowVisualizer((prev) => !prev)}
                />
              </TiledPane>
            )}

            {workspace === "cv" && (
              <TiledPane
                id="cv"
                title="4:cv"
                path="~/cv.md"
                badge="nvim • masked"
                isFocused={focusedPane === "cv"}
                onFocus={setFocusedPane}
                className="flex-1"
              >
                <CvPane onNavigate={handleSelectWorkspace} />
              </TiledPane>
            )}

            {workspace === "certs" && (
              <TiledPane
                id="certs"
                title="5:certs"
                path="~/certs"
                badge={`kaggle • ${CERTIFICATIONS.length} verified`}
                isFocused={focusedPane === "certs"}
                onFocus={setFocusedPane}
                className="flex-1"
              >
                <CertsPane selectedId={selectedCertId} onSelectId={setSelectedCertId} />
              </TiledPane>
            )}

            {workspace === "contact" && (
              <TiledPane
                id="contact"
                title="6:contact"
                path="~/contact.sh"
                badge="sendmail • online"
                isFocused={focusedPane === "contact"}
                onFocus={setFocusedPane}
                className="flex-1"
              >
                <ContactPane />
              </TiledPane>
            )}
          </Suspense>
        </main>

        <TmuxStatusBar
          cwd={cwd}
          workspace={workspace}
          cliOutput={cliOutput}
          drawerOpen={cliDrawerOpen}
          onSetDrawerOpen={setCliDrawerOpen}
          onRunCommand={handleRunCommand}
          onClearOutput={() => setCliOutput([])}
          inputRef={cliInputRef}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
