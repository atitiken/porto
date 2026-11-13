import { useState } from "react";
import { PROFILE } from "../../data/portfolioData";

export const ContactPane = () => {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("AI Research / Data Science Collaboration");
  const [message, setMessage] = useState(
    "Hi I'd like to reach out!"
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    const gmailWebLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
    const mailtoLink = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;

    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      window.location.href = mailtoLink;
    } else {
      window.open(gmailWebLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="border-b border-term-border pb-2.5">
        <span className="text-term-secondary">aeriel@arch-ai</span>
        <span className="text-term-muted">:</span>
        <span className="text-term-active">~</span>$ ./contact.sh --interactive
      </div>

      {/* Flat tmux 2-column split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-term-border divide-y lg:divide-y-0 lg:divide-x divide-term-border">
        {/* Left: Endpoints */}
        <div className="lg:col-span-5 p-4 space-y-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-term-active"># direct_endpoints</h2>
            <p className="text-term-muted leading-relaxed">
              Open to AI Research Engineer, Computer Vision, and ML Systems Engineering collaborations or roles.
            </p>
          </div>

          <div className="divide-y divide-term-border border-t border-b border-term-border">
            <div className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-term-muted text-[10px]">EMAIL</div>
                <div className="text-term-text truncate">{PROFILE.email}</div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-term-active hover:underline shrink-0"
              >
                {copied ? "[copied!]" : "[copy]"}
              </button>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-term-muted text-[10px]">LINKEDIN</div>
                <div className="text-term-text truncate">/in/aerielnathen</div>
              </div>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term-active hover:underline shrink-0"
              >
                [open ↗]
              </a>
            </div>

            <div className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-term-muted text-[10px]">GITHUB</div>
                <div className="text-term-text truncate">@atitiken</div>
              </div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-term-active hover:underline shrink-0"
              >
                [open ↗]
              </a>
            </div>
          </div>
        </div>

        {/* Right: Sendmail Form */}
        <form onSubmit={handleSendEmail} className="lg:col-span-7 p-4 space-y-3 bg-term-surface/50">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-term-active font-bold">
              sendmail --to={PROFILE.email}
            </span>
            <span className="text-term-muted">opens Gmail / Mail</span>
          </div>

          <div className="space-y-1">
            <label htmlFor="mail-subject" className="block text-[11px] text-term-muted">
              --subject
            </label>
            <input
              id="mail-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-term-border bg-term-bg text-term-text focus:outline-none focus:border-term-active"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mail-body" className="block text-[11px] text-term-muted">
              --body
            </label>
            <textarea
              id="mail-body"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-term-border bg-term-bg text-term-text focus:outline-none focus:border-term-active resize-y"
            />
          </div>

          <button
            type="submit"
            className="px-3 py-1.5 bg-term-active text-term-bg font-bold hover:opacity-90 transition-opacity"
          >
            [dispatch_mail]
          </button>
        </form>
      </div>
    </div>
  );
};
