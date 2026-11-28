import { useState } from "react";
import { PROFILE } from "../../data/portfolioData";

export const ContactPane = () => {
  const [copyStatus, setCopyStatus] = useState("idle");
  const [subject, setSubject] = useState("AI Research / Data Science Collaboration");
  const [message, setMessage] = useState("Hi I'd like to reach out!");
  const [formFeedback, setFormFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2200);
    } catch {
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 3000);
    }
  };

  const buildMailtoLink = () =>
    `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(
      message.trim()
    )}`;

  const buildGmailLink = () =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(message.trim())}`;

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setFormFeedback("Please fill in both --subject and --body before dispatching.");
      return;
    }
    setFormFeedback("Opening your default mail client...");
    window.location.href = buildMailtoLink();
  };

  return (
    <div className="space-y-5 text-xs max-w-5xl">
      <div className="border-b border-term-border pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-term-secondary">aeriel@arch-ai</span>
          <span className="text-term-muted">:</span>
          <span className="text-term-active">~</span>$ ./contact.sh --interactive
        </div>
        <span className="text-term-secondary">● West Jakarta (WIB / UTC+7)</span>
      </div>

      {/* Flat tmux 2-column split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-term-border divide-y lg:divide-y-0 lg:divide-x divide-term-border">
        {/* Left: Endpoints */}
        <div className="lg:col-span-5 p-4 sm:p-5 space-y-4">
          <div className="space-y-1.5">
            <h1 className="font-sans text-lg font-bold text-term-text">
              Direct Contact &amp; Endpoints
            </h1>
            <p className="font-sans text-sm text-term-muted leading-relaxed">
              Open to AI Research Engineer, Computer Vision, and ML Systems Engineering collaborations or roles.
            </p>
          </div>

          <div className="divide-y divide-term-border border-t border-b border-term-border">
            <div className="py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-term-muted text-xs">EMAIL</div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-term-text hover:text-term-active transition-colors truncate block"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[32px] px-2 text-term-active hover:bg-term-elevated transition-colors shrink-0"
              >
                {copyStatus === "copied"
                  ? "[copied!]"
                  : copyStatus === "error"
                  ? "[select manually]"
                  : "[copy]"}
              </button>
            </div>

            <div className="py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-term-muted text-xs">LINKEDIN</div>
                <div className="text-term-text truncate">/in/aerielnathen</div>
              </div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[32px] px-2 text-term-active hover:bg-term-elevated transition-colors shrink-0"
              >
                [open ↗]
              </a>
            </div>

            <div className="py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-term-muted text-xs">GITHUB</div>
                <div className="text-term-text truncate">@atitiken</div>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-[32px] px-2 text-term-active hover:bg-term-elevated transition-colors shrink-0"
              >
                [open ↗]
              </a>
            </div>
          </div>

          <div role="status" aria-live="polite" className="text-xs text-term-secondary min-h-[18px]">
            {copyStatus === "copied" && `Copied ${PROFILE.email} to clipboard.`}
            {copyStatus === "error" && "Clipboard unavailable — click the email link directly."}
          </div>
        </div>

        {/* Right: Sendmail Form */}
        <form onSubmit={handleSendEmail} className="lg:col-span-7 p-4 sm:p-5 space-y-3.5 bg-term-surface/50">
          <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
            <h2 className="text-term-active font-bold">
              sendmail --to={PROFILE.email}
            </h2>
            <span className="text-term-muted">uses Mail app or Gmail</span>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mail-subject" className="block text-xs text-term-muted">
              --subject
            </label>
            <input
              id="mail-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (formFeedback) setFormFeedback("");
              }}
              className="w-full px-3 py-2 text-base sm:text-xs border border-term-border-control bg-term-bg text-term-text focus:outline-none focus:border-term-active"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mail-body" className="block text-xs text-term-muted">
              --body
            </label>
            <textarea
              id="mail-body"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (formFeedback) setFormFeedback("");
              }}
              className="w-full px-3 py-2 text-base sm:text-xs font-sans border border-term-border-control bg-term-bg text-term-text focus:outline-none focus:border-term-active resize-y leading-relaxed"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              className="min-h-[36px] px-3.5 py-1.5 bg-term-active text-term-bg font-bold hover:opacity-90 transition-opacity"
            >
              [dispatch_mail]
            </button>
            <a
              href={buildGmailLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[36px] px-3 py-1.5 border border-term-border-control text-term-text hover:border-term-active hover:text-term-active transition-colors"
            >
              [open in Gmail ↗]
            </a>
          </div>

          <div role="status" aria-live="polite" className="text-xs text-term-warn min-h-[18px]">
            {formFeedback}
          </div>
        </form>
      </div>
    </div>
  );
};
