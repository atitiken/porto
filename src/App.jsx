import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BootSequence } from "./components/BootSequence";
import { TiledPane } from "./components/TiledPane";
import { TmuxStatusBar } from "./components/TmuxStatusBar";
import { TopBar } from "./components/TopBar";
import { CertsPane } from "./components/panes/CertsPane";
import { ContactPane } from "./components/panes/ContactPane";
import { CvPane } from "./components/panes/CvPane";
import { DevlogPane } from "./components/panes/DevlogPane";
import { NeofetchPane } from "./components/panes/NeofetchPane";
import { ProjectsPane } from "./components/panes/ProjectsPane";
import { TelemetryPane } from "./components/panes/TelemetryPane";
import { THEMES, THEME_ORDER } from "./data/themes";
import { CERTIFICATIONS, DEVLOG_ENTRIES, PROJECTS } from "./data/portfolioData";
import { WORKSPACES, executeTerminalCommand } from "./data/virtualFs";

export function App() {
  const [booted, setBooted] = useState(false);
  const [themeId, setThemeId] = useState("carbon");
  const [workspace, setWorkspace] = useState("home");
  const [cwd, setCwd] = useState("~");
  const [focusedPane, setFocusedPane] = useState("neofetch");
  const [maximizedPane, setMaximizedPane] = useState(null);

  const [devlogFilter, setDevlogFilter] = useState("ALL");
  const [devlogQuery, setDevlogQuery] = useState("");
  const [selectedDevlogId, setSelectedDevlogId] = useState(DEVLOG_ENTRIES[1]?.id || DEVLOG_ENTRIES[0].id);

  const [projectCategory, setProjectCategory] = useState("all");
  const [selectedProjectId, setSelectedProjectId] = useState(PROJECTS[0].id);
  const [showVisualizer, setShowVisualizer] = useState(false);

  const [selectedCertId, setSelectedCertId] = useState(CERTIFICATIONS[0].id);

  const [cliOutput, setCliOutput] = useState([]);
  const cliInputRef = useRef(null);

  // Sync CSS variables to root
  useEffect(() => {
    const theme = THEMES[themeId] || THEMES.carbon;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme.id);
    Object.entries(theme.vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });
  }, [themeId]);

  const handleSelectWorkspace = useCallback((wsId, customCwd) => {
    setWorkspace(wsId);
    setMaximizedPane(null);
    if (customCwd) {
      setCwd(customCwd);
    } else {
      const meta = WORKSPACES.find((w) => w.id === wsId);
      if (meta) {
        setCwd(meta.path === "~/cv.md" || meta.path === "~/contact.sh" ? "~" : meta.path);
      }
    }
    if (wsId === "home") setFocusedPane("neofetch");
    else setFocusedPane(wsId);
  }, []);

  // Global vim/tmux keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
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

      if (e.key === "/") {
        e.preventDefault();
        cliInputRef.current?.focus();
        return;
      }

      // 1-6 switch tmux windows
      const idx = Number(e.key) - 1;
      if (!Number.isNaN(idx) && idx >= 0 && idx < WORKSPACES.length) {
        handleSelectWorkspace(WORKSPACES[idx].id);
        return;
      }

      // z toggles zoom on home
      if (e.key.toLowerCase() === "z" && workspace === "home") {
        setMaximizedPane((prev) => (prev ? null : focusedPane));
        return;
      }

      // j/k or Up/Down row selection in list panes
      if (e.key === "j" || e.key === "ArrowDown" || e.key === "k" || e.key === "ArrowUp") {
        const delta = e.key === "j" || e.key === "ArrowDown" ? 1 : -1;

        if (workspace === "devlog") {
          e.preventDefault();
          const q = devlogQuery.toLowerCase().trim();
          const list = DEVLOG_ENTRIES.filter((d) => {
            if (devlogFilter !== "ALL" && !d.categories.includes(devlogFilter)) return false;
            if (!q) return true;
            const hay = `${d.id} ${d.hash} ${d.date} ${d.context} ${d.categories.join(" ")} ${d.title} ${d.summary} ${d.bullets.join(" ")} ${d.metrics.join(" ")}`.toLowerCase();
            return hay.includes(q);
          });
          if (list.length === 0) return;
          const cur = Math.max(0, list.findIndex((d) => d.id === selectedDevlogId));
          const next = (cur + delta + list.length) % list.length;
          setSelectedDevlogId(list[next].id);
        } else if (workspace === "projects") {
          e.preventDefault();
          const list = PROJECTS.filter((p) =>
            projectCategory === "all" ? p.category !== "archive" : p.category === projectCategory
          );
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
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    workspace,
    focusedPane,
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

  return (
    <div className="min-h-screen flex flex-col bg-term-bg text-term-text relative">
      <div className="crt-overlay fixed inset-0 pointer-events-none z-20 no-print" />

      <AnimatePresence>
        {!booted && <BootSequence onComplete={() => setBooted(true)} />}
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
                title="0:neofetch"
                path="~/README.md"
                badge="zsh"
                isFocused={focusedPane === "neofetch"}
                onFocus={setFocusedPane}
                isMaximized={maximizedPane === "neofetch"}
                onToggleMaximize={handleToggleMaximize}
                className={maximizedPane === "neofetch" ? "xl:col-span-12" : "xl:col-span-7"}
              >
                <NeofetchPane
                  onNavigate={handleSelectWorkspace}
                  onRunCommand={(cmd) => handleRunCommand(cmd, [])}
                />
              </TiledPane>
            )}

            {maximizedPane !== "neofetch" && (
              <TiledPane
                id="telemetry"
                title="1:telemetry"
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

        {workspace === "devlog" && (
          <TiledPane
            id="devlog"
            title="1:journalctl"
            path="~/devlog"
            badge="2025 – Nov 2026"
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
            title="2:ranger"
            path="~/projects"
            badge="Research + Prod"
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
            title="3:nvim"
            path="~/cv.md"
            badge="masked"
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
            title="4:certs"
            path="~/certs"
            badge={`${CERTIFICATIONS.length} verified`}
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
            title="5:ssh"
            path="~/contact.sh"
            badge="online"
            isFocused={focusedPane === "contact"}
            onFocus={setFocusedPane}
            className="flex-1"
          >
            <ContactPane />
          </TiledPane>
        )}
      </main>

      <TmuxStatusBar
        cwd={cwd}
        workspace={workspace}
        cliOutput={cliOutput}
        onRunCommand={handleRunCommand}
        onClearOutput={() => setCliOutput([])}
        inputRef={cliInputRef}
      />
    </div>
  );
}

export default App;
