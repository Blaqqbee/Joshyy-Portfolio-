import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Download,
  Globe,
  Mail,
  PenTool,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

interface ResumeDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
  resumeUrl: string;
}

const DOSSIER_WORK = [
  {
    brand: 'Bitget Wallet',
    accent: 'from-[#22d3ee] to-[#2563EB]',
    description:
      'Created product-focused promotional content and clear user messaging to drive awareness around wallet features and adoption.',
  },
  {
    brand: 'Tangem Wallet',
    accent: 'from-[#FF6B2C] to-[#ea580c]',
    description:
      'Produced consumer-friendly product ad content and storytelling highlighting hardware security and everyday usability.',
  },
  {
    brand: 'Kimia Protocol',
    accent: 'from-[#6096ff] to-[#1d4ed8]',
    description:
      'Wrote clear narrative and promotional content translating technical protocol features for broader audiences.',
  },
  {
    brand: 'Gno.land',
    accent: 'from-[#A3E635] to-[#65a30d]',
    description:
      'Authored long-form educational and technical threads breaking down complex on-chain software architecture into engaging, accessible stories.',
  },
];

const WRITING_SKILLS = [
  'Founder Ghostwriting',
  'Direct-Response Ad Copy',
  'Content Strategy',
  'Technical Storytelling',
];

const CREATIVE_SKILLS = [
  'Product Ads',
  'Motion Graphics',
  'Project Art',
  'Campaign Direction',
];

const EMAIL_ADDRESS = 'joshuatongzum@gmail.com';
const TELEGRAM_URL = 'https://t.me/Tongzum_joshua1';
const X_URL = 'https://x.com/Ox_Joshyy';

export const ResumeDossierModal: React.FC<ResumeDossierModalProps> = ({
  isOpen,
  onClose,
  onOpenContact,
  resumeUrl,
}) => {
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

  const hasResumeUrl = resumeUrl.trim().length > 0;

  const handlePrintFallback = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-dossier-title"
        >
          {/* Frosted Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111318]/50 backdrop-blur-md print:hidden"
          />

          {/* Scrollable Glossy Editorial Dossier Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="dossier-print-container relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[32px] border-[1.5px] border-[#111318]/20 bg-[#F7F8FC] shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_32px_70px_-18px_rgba(17,19,24,0.38)]"
          >
            {/* Subtle Electric Daylight Glows inside Modal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#2563EB]/14 blur-3xl print:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 bottom-12 h-48 w-48 rounded-full bg-[#FF6B2C]/12 blur-3xl print:hidden"
            />

            {/* Sticky Glossy Header Bar */}
            <div className="relative z-10 border-b border-[#111318]/10 bg-white/82 px-5 py-5 backdrop-blur-xl sm:px-8 sm:py-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
                    Creative Dossier
                  </p>
                  <h2
                    id="resume-dossier-title"
                    className="mt-1 font-serif text-3xl leading-none tracking-tight text-[#111318] sm:text-4xl"
                  >
                    Tongzum Joshua
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold text-[#111318]/80 sm:text-[15px]">
                    Content Strategist, Ghostwriter &amp; Creative Producer
                  </p>
                </div>

                {/* Top-Right Actions: Download PDF & Close */}
                <div className="flex items-center gap-2 shrink-0 print:hidden">
                  {hasResumeUrl ? (
                    <a
                      href={resumeUrl}
                      download="Tongzum_Joshua_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glossy-cobalt-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white whitespace-nowrap sm:text-sm"
                    >
                      <span>Download PDF</span>
                      <Download className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePrintFallback}
                      className="glossy-cobalt-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white whitespace-nowrap cursor-pointer sm:text-sm"
                    >
                      <span>Download PDF</span>
                      <Download className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close Creative Dossier"
                    className="glossy-frosted-btn flex h-9 w-9 items-center justify-center rounded-full text-[#111318] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Meta Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/12 bg-white/90 px-3 py-1 font-mono text-[11px] font-medium text-[#111318]/85 shadow-[inset_0_1px_0_#fff]">
                  <Globe className="h-3 w-3 text-[#2563EB]" />
                  <span>Remote (Global / WAT)</span>
                </span>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/12 bg-white/90 px-3 py-1 font-mono text-[11px] font-medium text-[#111318]/85 shadow-[inset_0_1px_0_#fff] transition-colors hover:text-[#2563EB]"
                >
                  <Mail className="h-3 w-3 text-[#FF6B2C]" />
                  <span>{EMAIL_ADDRESS}</span>
                </a>
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111318]/12 bg-white/90 px-3 py-1 font-mono text-[11px] font-medium text-[#111318]/85 shadow-[inset_0_1px_0_#fff] transition-colors hover:text-[#2563EB]"
                >
                  <span>@Ox_Joshyy</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="relative z-10 flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              {/* Profile Callout */}
              <section>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
                  Profile
                </p>
                <div className="glossy-glass mt-2.5 rounded-2xl p-5">
                  <p className="text-sm leading-relaxed text-[#111318]/85 sm:text-[15px]">
                    Human-voiced ghostwriter, content strategist, and visual creative helping tech,
                    fintech, and Web3 brands turn complex products into clear stories,
                    high-converting product ads, and standout launch campaigns.
                  </p>
                </div>
              </section>

              {/* Selected Projects & Work (4 Crisp Glossy Timeline Cards) */}
              <section>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
                      Selected Projects &amp; Work
                    </p>
                    <h3 className="mt-1 font-serif text-2xl tracking-tight text-[#111318]">
                      Independent Content Strategist, Ghostwriter &amp; Ad Creative
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#111318]/12 bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#111318]/75">
                    2025–Present
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {DOSSIER_WORK.map((item, idx) => (
                    <div
                      key={item.brand}
                      className="glossy-card rounded-2xl p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${item.accent} shadow-sm`}
                            aria-hidden="true"
                          />
                          <h4 className="text-base font-bold tracking-tight text-[#111318]">
                            {item.brand}
                          </h4>
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#111318]/40 tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#111318]/75 sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Core Skills (2 Glossy Tag Columns) */}
              <section>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
                  Core Skills
                </p>

                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Column 1: Writing & Strategy */}
                  <div className="glossy-glass rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-[#111318] bg-gradient-to-b from-[#cbf565] to-[#A3E635] text-[#111318]">
                        <PenTool className="h-3.5 w-3.5" />
                      </span>
                      <h4 className="text-sm font-bold text-[#111318]">Writing &amp; Strategy</h4>
                    </div>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {WRITING_SKILLS.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#111318]/14 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#111318] shadow-[inset_0_1px_0_#fff]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Creative & Visuals */}
                  <div className="glossy-glass rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-[#111318] bg-gradient-to-b from-[#ff9666] to-[#FF6B2C] text-white">
                        <Sparkles className="h-3.5 w-3.5" />
                      </span>
                      <h4 className="text-sm font-bold text-[#111318]">Creative &amp; Visuals</h4>
                    </div>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {CREATIVE_SKILLS.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#111318]/14 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-[#111318] shadow-[inset_0_1px_0_#fff]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Highlights (Glossy Accent Badge Card) */}
              <section>
                <p className="font-mono text-[11px] font-semibold tracking-wider text-[#2563EB] uppercase">
                  Highlights
                </p>
                <div className="relative mt-3 overflow-hidden rounded-2xl border-[1.5px] border-[#111318] bg-gradient-to-br from-[#3b82f6] via-[#2563EB] to-[#1d4ed8] p-5 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.65),0_14px_30px_-12px_rgba(37,99,235,0.45),0_3px_0_0_#111318]">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-white/18 text-[#A3E635] backdrop-blur-md">
                      <Award className="h-5 w-5" />
                    </span>
                    <div>
                      <h4 className="text-base font-bold leading-snug text-white">
                        Best Creator — Multiple Global Campaigns
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/88 sm:text-sm">
                        Emerged as best creator across several global campaigns for standout
                        storytelling and creative execution.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Modal Footer Strip */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#111318]/10 bg-white/85 px-5 py-4 backdrop-blur-xl sm:px-8 print:hidden">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="glossy-cobalt-btn rounded-full px-5 py-2.5 text-xs font-bold text-white whitespace-nowrap cursor-pointer sm:text-sm"
              >
                Work with me
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glossy-frosted-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#111318] whitespace-nowrap hover:text-[#2563EB]"
                >
                  <Send className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>Telegram</span>
                </a>
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glossy-frosted-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#111318] whitespace-nowrap hover:text-[#2563EB]"
                >
                  <span className="font-mono text-xs">𝕏</span>
                  <span>@Ox_Joshyy</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
