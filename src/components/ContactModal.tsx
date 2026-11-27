import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Send, Mail, Copy, Check, ArrowUpRight, FileText } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume?: () => void;
  contextNote?: string;
  resumeUrl: string;
}

const EMAIL_ADDRESS = 'joshuatongzum@gmail.com';
const TELEGRAM_URL = 'https://t.me/Tongzum_joshua1';
const X_URL = 'https://x.com/Ox_Joshyy';

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onOpenResume,
  contextNote,
  resumeUrl,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const hasResumeUrl = resumeUrl.trim().length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          {/* Frosted dark backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111318]/45 backdrop-blur-md"
          />

          {/* Glossy Neo-Editorial Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="glossy-glass relative z-10 w-full max-w-lg overflow-hidden rounded-[28px] p-6 sm:p-8"
          >
            {/* Subtle top glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 right-0 h-36 w-56 rounded-full bg-[#2563EB]/18 blur-3xl"
            />

            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-[#2563EB]">
                  {contextNote || 'Direct Contact'}
                </p>
                <h2
                  id="contact-modal-title"
                  className="mt-1 font-serif text-3xl leading-tight tracking-tight text-[#111318] sm:text-4xl"
                >
                  Let&apos;s build something sharp.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#111318]/70">
                  Reach out directly on Telegram, X, or email. Fast replies for launches,
                  ghostwriting retainers, and remote roles.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="glossy-frosted-btn flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#111318] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Direct Channel Stack */}
            <div className="relative mt-6 space-y-3">
              {/* Telegram */}
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glossy-cobalt-btn flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-white"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
                    <Send className="h-4 w-4" />
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-bold leading-tight">Telegram</span>
                    <span className="block font-mono text-xs text-white/85">@Tongzum_joshua1</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              {/* X DM */}
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="glossy-dark-btn flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-white"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 font-mono text-sm font-bold">
                    𝕏
                  </span>
                  <span className="text-left">
                    <span className="block text-sm font-bold leading-tight">X (Twitter) DM</span>
                    <span className="block font-mono text-xs text-white/75">@Ox_Joshyy</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              {/* Email + One-Tap Copy */}
              <div className="flex items-center gap-2 rounded-2xl border-[1.5px] border-[#111318]/15 bg-white/85 p-2 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95)]">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-[#111318]/[0.04]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#111318]/10 bg-[#F7F8FC] text-[#111318]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#111318]/60">Email</span>
                    <span className="block truncate font-mono text-xs font-medium text-[#111318] sm:text-sm">
                      {EMAIL_ADDRESS}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    copied
                      ? 'border-[1.5px] border-[#111318] bg-[#A3E635] text-[#111318]'
                      : 'glossy-frosted-btn text-[#111318]'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Resume Dossier Trigger */}
              {onOpenResume ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="glossy-frosted-btn flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[#111318] cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#2563EB]" />
                    <span>Open Creative Dossier (Resume)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              ) : hasResumeUrl ? (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glossy-frosted-btn flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[#111318]"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#2563EB]" />
                    <span>View Full Resume</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <a
                  href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent('Resume Request — Tongzum Joshua (zum.)')}`}
                  className="glossy-frosted-btn flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[#111318]"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-[#2563EB]" />
                    <span>Request Resume via Email</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
