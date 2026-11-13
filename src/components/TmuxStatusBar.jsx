import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { QUICK_COMMANDS, getAutocompleteSuggestions } from "../data/virtualFs";

export const TmuxStatusBar = ({
  cwd,
  workspace,
  cliOutput,
  onRunCommand,
  onClearOutput,
  inputRef,
}) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const fallbackRef = useRef(null);
  const logContainerRef = useRef(null);
  const activeRef = inputRef || fallbackRef;

  const suggestions = getAutocompleteSuggestions(input, cwd);

  useEffect(() => {
    if (drawerOpen && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [cliOutput, drawerOpen]);

  const submitCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const nextHistory = [...history, cmd];
    setHistory(nextHistory);
    setHistoryIdx(-1);
    setInput("");
    const result = onRunCommand(cmd, nextHistory);
    if (result?.clear) {
      setDrawerOpen(false);
    } else if (result?.lines?.length) {
      setDrawerOpen(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitCommand(input);
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= history.length - 1) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <footer className="sticky bottom-0 z-30 border-t border-term-border bg-term-surface no-print">
      {/* Expandable stdout buffer */}
      <AnimatePresence>
        {drawerOpen && cliOutput.length > 0 && (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="border-b border-term-border bg-term-bg overflow-hidden"
          >
            <div className="px-3 py-2">
              <div className="flex items-center justify-between text-[11px] text-term-muted border-b border-term-border pb-1 mb-1.5">
                <span className="text-term-active">[stdout buffer]</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onClearOutput();
                      setDrawerOpen(false);
                    }}
                    className="hover:text-term-active"
                  >
                    [clear]
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="hover:text-term-active"
                  >
                    [close]
                  </button>
                </div>
              </div>

              <div
                ref={logContainerRef}
                className="max-h-40 overflow-y-auto space-y-1 text-xs font-mono"
              >
                {cliOutput.map((entry, idx) => (
                  <div key={idx} className="space-y-0.5">
                    {entry.cmd && (
                      <div className="text-term-muted">
                        <span className="text-term-secondary">aeriel@arch-ai</span>:
                        <span className="text-term-active">{entry.cwd}</span>$ {entry.cmd}
                      </div>
                    )}
                    {entry.lines.map((line, lIdx) => (
                      <div
                        key={lIdx}
                        className={
                          line.type === "accent"
                            ? "text-term-active font-semibold"
                            : line.type === "success"
                            ? "text-term-secondary"
                            : line.type === "warn"
                            ? "text-term-warn"
                            : line.type === "muted"
                            ? "text-term-muted"
                            : "text-term-text"
                        }
                      >
                        {line.text}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>

      {/* Command bar + quick aliases */}
      <div className="px-3 py-1.5 space-y-1">
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-term-muted shrink-0">keys: 1-6 tab • j/k row •</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => submitCommand(cmd)}
                className="text-term-muted hover:text-term-active transition-colors whitespace-nowrap"
              >
                [{cmd}]
              </button>
            ))}
          </div>

          {suggestions.length > 0 && (
            <button
              type="button"
              onClick={() => setInput(suggestions[0])}
              className="hidden md:inline text-term-active shrink-0"
            >
              Tab→ {suggestions[0]}
              {suggestions.length > 1 ? ` (+${suggestions.length - 1})` : ""}
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitCommand(input);
          }}
          className="flex items-center gap-2 bg-term-bg border border-term-border focus-within:border-term-active px-2.5 py-1 text-xs"
        >
          <span className="shrink-0 select-none">
            <span className="text-term-secondary">aeriel@arch-ai</span>
            <span className="text-term-muted">:</span>
            <span className="text-term-active">{cwd}</span>
            <span className="text-term-text ml-1">$</span>
          </span>

          <input
            ref={activeRef}
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setHistoryIdx(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder="type command (help, journalctl, vit, cat cv.md, grep LiteLLM)..."
            aria-label="Interactive Linux terminal prompt"
            className="flex-1 bg-transparent text-term-text placeholder:text-term-muted focus:outline-none min-w-0"
          />

          {cliOutput.length > 0 && (
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="text-[11px] text-term-muted hover:text-term-active shrink-0"
            >
              [{drawerOpen ? "hide_log" : "show_log"}]
            </button>
          )}

          <button
            type="submit"
            className="text-[11px] text-term-active hover:underline shrink-0"
          >
            [enter]
          </button>

          <span className="hidden lg:inline text-[11px] text-term-muted border-l border-term-border pl-2 shrink-0">
            tmux:{workspace}
          </span>
        </form>
      </div>
    </footer>
  );
};
