import React, { useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FileText,
  Film,
  Mail,
  Menu,
  PenTool,
  Send,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { ProjectArtwork, type ProjectArtId } from './components/ProjectArtwork';
import { ContactModal } from './components/ContactModal';
import { FloatingResumeDock, ResumeMascot } from './components/ResumeMascot';
import { ResumeDossierModal } from './components/ResumeDossierModal';

// ============================================================================
// EASY-EDIT CONFIGURATION (Update portrait, resume link, or project copy)
// ============================================================================
const PROFILE_AVATAR_URL =
  '/assets/aistudio/file_00000000536881f49363674b3796fcf0_9687b147.png';
const RESUME_URL =
  '/assets/aistudio/Tongzum_Joshua___Resume__1__7dd5a436.pdf';

// Update titles, 1-line descriptions, or thumbnails for your two newest X pieces here:
const NEW_PROJECT_1 = {
  title: 'Cold-Traffic Motion Commercial',
  description:
    'High-retention video and motion piece built to hook skeptical viewers and make the product click fast.',
  url: 'https://x.com/Ox_Joshyy/status/2130230117582373326',
  thumbnailUrl: '',
};

const NEW_PROJECT_2 = {
  title: 'Direct-Response Copy Campaign',
  description:
    'Conversion-focused campaign post exposing why past solutions failed and framing the product as the obvious answer.',
  url: 'https://x.com/Ox_Joshyy/status/2129957122129408229',
  thumbnailUrl: '',
};

type ProjectCategory = 'Thread + Video' | 'Video & Motion' | 'Written Threads';
type FilterCategory = 'All' | ProjectCategory;

interface ProjectItem {
  id: string;
  artId: ProjectArtId;
  title: string;
  categories: ProjectCategory[];
  formatBadge: string;
  roleTag: string;
  description: string;
  url: string;
  mediaKind: 'video' | 'thread' | 'motion';
  thumbnailUrl: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'gloam',
    artId: 'gloam',
    title: 'Gloam – Financial Privacy on Public Chains',
    categories: ['Thread + Video'],
    formatBadge: '▶ Thread + Video',
    roleTag: 'Research • Script • Video',
    description:
      'A research thread starting from a real-world angle on airdrops and wallet exposure, then breaking down shielded vaults, zero-knowledge proofs, relayers, and selective disclosure.',
    url: 'https://x.com/Ox_Joshyy/status/2125630086129008846',
    mediaKind: 'video',
    thumbnailUrl: '',
  },
  {
    id: 'sight-hood',
    artId: 'sight-hood',
    title: 'Sight Hood – Onchain Prediction Markets',
    categories: ['Thread + Video'],
    formatBadge: '▶ Video + Thread',
    roleTag: 'Product Explainer • Thread • Motion',
    description:
      'Clean product explainer covering non-custodial design, UP/DOWN markets, categorical AMM markets, settlement, and the creator program.',
    url: 'https://x.com/Ox_Joshyy/status/2124007790817513978',
    mediaKind: 'video',
    thumbnailUrl: '',
  },
  {
    id: 'gno-land',
    artId: 'gno-land',
    title: 'Gno.land – Building on Transparent Code',
    categories: ['Written Threads'],
    formatBadge: '✎ Technical Thread',
    roleTag: 'Content Strategy • Technical Writing',
    description:
      'Long-form ecosystem thread breaking down Gno’s open-source on-chain code model, showing developers why composing from existing transparent code beats starting from zero.',
    url: 'https://x.com/Tongzum_joshua/status/2095044992356016315',
    mediaKind: 'thread',
    thumbnailUrl: '',
  },
  {
    id: 'monica-cash',
    artId: 'monica-cash',
    title: 'Monica Cash – Crypto to Naira Motion',
    categories: ['Video & Motion'],
    formatBadge: '◈ Motion Graphics',
    roleTag: 'Storyboarding • 2D/3D Motion',
    description:
      'Short commercial motion piece showcasing instant crypto deposit to Naira cash-out, airtime/data/TV bill payments, and virtual USD cards.',
    url: 'https://x.com/Ox_Joshyy/status/2121564018045333953',
    mediaKind: 'motion',
    thumbnailUrl: '',
  },
  {
    id: 'four-sales-ad',
    artId: 'four-sales',
    title: 'Direct-Response Ad Rewrite & 3D Commercial',
    categories: ['Thread + Video', 'Video & Motion'],
    formatBadge: '▶ Thread + 3D Motion Video',
    roleTag: 'Copywriting • Ad Strategy • 3D Motion',
    description:
      'Rebuilt an e-commerce product ad using the Four Sales framework (Content, Hope, Value, Impulse) and produced the revised script as a 3D motion commercial.',
    url: 'https://x.com/Ox_Joshyy/status/2126315596505555016',
    mediaKind: 'video',
    thumbnailUrl: '',
  },
  {
    id: 'bitget-wallet',
    artId: 'bitget-wallet',
    title: 'Bitget Wallet – Virtual Account for International Payments',
    categories: ['Video & Motion'],
    formatBadge: '▶ Product Video',
    roleTag: 'Product Walkthrough • Video Production',
    description:
      'Walkthrough of setting up Bitget Wallet’s Virtual Account using BVN, receiving USD/EUR payments, and auto-converting them into USDC.',
    url: 'https://x.com/Ox_Joshyy/status/2118928092475359269',
    mediaKind: 'video',
    thumbnailUrl: '',
  },
  {
    id: 'tangem-wallet',
    artId: 'tangem',
    title: 'Tangem – Seedless Hardware Wallet & Self-Custody',
    categories: ['Thread + Video'],
    formatBadge: '▶ Video + Thread',
    roleTag: 'Storytelling • Product Explainer • Thread',
    description:
      'Explains the real risks of seed phrases and self-custody mistakes, then shows how Tangem’s seedless card and ring system offers a more practical backup method.',
    url: 'https://x.com/Ox_Joshyy/status/2118198503658684435',
    mediaKind: 'video',
    thumbnailUrl: '',
  },
  {
    id: 'cold-traffic-video-motion',
    artId: 'cold-video',
    title: NEW_PROJECT_1.title,
    categories: ['Video & Motion'],
    formatBadge: '▶ Video / Motion',
    roleTag: 'Video • Motion Graphics',
    description: NEW_PROJECT_1.description,
    url: NEW_PROJECT_1.url,
    mediaKind: 'motion',
    thumbnailUrl: NEW_PROJECT_1.thumbnailUrl,
  },
  {
    id: 'cold-traffic-copy-campaign',
    artId: 'copy-campaign',
    title: NEW_PROJECT_2.title,
    categories: ['Written Threads'],
    formatBadge: '✎ Copy / Campaign',
    roleTag: 'Copywriting • Campaign Strategy',
    description: NEW_PROJECT_2.description,
    url: NEW_PROJECT_2.url,
    mediaKind: 'thread',
    thumbnailUrl: NEW_PROJECT_2.thumbnailUrl,
  },
];

const EMAIL_ADDRESS = 'joshuatongzum@gmail.com';
const TELEGRAM_URL = 'https://t.me/Tongzum_joshua1';
const X_URL = 'https://x.com/Ox_Joshyy';

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Thread + Video',
  'Video & Motion',
  'Written Threads',
];

const MARQUEE_ITEMS = [
  'GLOAM',
  'SIGHT HOOD',
  'BITGET WALLET',
  'TANGEM WALLET',
  'GNO.LAND',
  'MONICA CASH',
  'KIMIA PROTOCOL',
  'CONTENT STRATEGY',
  'GHOSTWRITING',
  'MOTION GRAPHICS',
  'AI VIDEO EXPLAINERS',
];

const COLD_TRAFFIC_STEPS = [
  {
    number: '01.',
    title: '01. Expose Why Past Solutions Failed',
    copy: 'Opening visual and copy hooks call out the broken promises buyers are tired of hearing, lowering their guard in the first three seconds.',
    badgeClass:
      'bg-gradient-to-b from-[#ff9666] to-[#FF6B2C] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_10px_20px_-6px_rgba(255,107,44,0.48)]',
    glowClass: 'from-[#FF6B2C]/12 via-transparent to-transparent',
    kicker: 'First 3 Seconds',
  },
  {
    number: '02.',
    title: '02. Confirm The Real Problem',
    copy: 'Original copywriting validates what prospects already suspected was holding them back, building instant trust before pitching a single feature.',
    badgeClass:
      'bg-gradient-to-b from-[#6095ff] to-[#2563EB] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_10px_20px_-6px_rgba(37,99,235,0.48)]',
    glowClass: 'from-[#2563EB]/12 via-transparent to-transparent',
    kicker: 'Instant Trust',
  },
  {
    number: '03.',
    title: '03. Make Your Product The Obvious Answer',
    copy: 'Custom animation and motion graphics make your product mechanism click visually, turning skepticism into decisive action.',
    badgeClass:
      'bg-gradient-to-b from-[#cbf565] to-[#A3E635] text-[#111318] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.85),0_10px_20px_-6px_rgba(132,204,22,0.42)]',
    glowClass: 'from-[#A3E635]/14 via-transparent to-transparent',
    kicker: 'Visual Clarity',
  },
];

const CORE_PILLARS = [
  {
    title: 'Content Strategy',
    description:
      'Narrative positioning, campaign angles, and buyer-psychology frameworks built to turn attention into trust.',
    icon: Compass,
    badgeClass:
      'bg-gradient-to-b from-[#6095ff] to-[#2563EB] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.7),0_10px_20px_-6px_rgba(37,99,235,0.45)]',
    tintGlow: 'from-[#2563EB]/10 via-transparent to-transparent',
  },
  {
    title: 'Ghostwriting & Copywriting',
    description:
      'Strictly human-written X threads, product launch narratives, and direct-response ad scripts.',
    icon: PenTool,
    badgeClass:
      'bg-gradient-to-b from-[#cbf565] to-[#A3E635] text-[#111318] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.8),0_10px_20px_-6px_rgba(132,204,22,0.4)]',
    tintGlow: 'from-[#A3E635]/14 via-transparent to-transparent',
  },
  {
    title: 'Motion Graphics',
    description:
      'Crisp 2D & 3D commercial motion pieces and UI showcases designed to hold retention from second one.',
    icon: Sparkles,
    badgeClass:
      'bg-gradient-to-b from-[#ff9666] to-[#FF6B2C] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),0_10px_20px_-6px_rgba(255,107,44,0.45)]',
    tintGlow: 'from-[#FF6B2C]/12 via-transparent to-transparent',
  },
  {
    title: 'AI Video Explainers & Ads',
    description:
      'Fast-turnaround AI-assisted product commercials and launch films that make technical products effortless to grasp.',
    icon: Film,
    badgeClass:
      'bg-gradient-to-b from-[#333a4d] to-[#111318] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.35),0_10px_20px_-6px_rgba(17,19,24,0.38)]',
    tintGlow: 'from-[#2563EB]/8 via-transparent to-transparent',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Angle & Script',
    description:
      'Lock down the core narrative, audience hook, and conversion goal before touching visuals.',
  },
  {
    step: '02',
    title: 'Production & Motion',
    description:
      'Write strictly human copy and produce the motion graphics or AI explainer scenes with tight pacing.',
  },
  {
    step: '03',
    title: 'Polish & Launch',
    description:
      'Refine sound, typography, and motion timing, delivered ready to publish and convert.',
  },
];

const CREATIVE_TAKES = [
  {
    quote: "People don't skip ads. They skip boring first three seconds.",
    tilt: '-rotate-[1.8deg]',
    bg: 'from-[#fff7ed]/95 via-white/85 to-[#ffedd5]/75',
    tag: 'Hook Discipline',
    dotColor: 'bg-[#FF6B2C]',
  },
  {
    quote: 'Great motion explains in 20 seconds what a doc buries in 20 paragraphs.',
    tilt: 'rotate-[1.2deg]',
    bg: 'from-[#eff6ff]/95 via-white/85 to-[#dbeafe]/75',
    tag: 'Visual Clarity',
    dotColor: 'bg-[#2563EB]',
  },
  {
    quote: 'AI speeds up visuals. Human taste still wins the click.',
    tilt: '-rotate-[1.1deg]',
    bg: 'from-[#f7fee7]/95 via-white/85 to-[#ecfccb]/75',
    tag: 'Editorial Edge',
    dotColor: 'bg-[#84CC16]',
  },
];

const ENGAGEMENT_OPTIONS = [
  {
    title: 'Product Launch Package',
    kicker: 'For Launches & Campaigns',
    description:
      'Script + Motion or AI Explainer Video + Launch Thread engineered to introduce a new product or feature clearly.',
    cta: 'Start a launch brief',
    accent: 'cobalt' as const,
  },
  {
    title: 'Content & Ghostwriting Retainer',
    kicker: 'Ongoing Growth',
    description:
      'Weekly narrative strategy, founder/brand threads, and direct-response campaign copy written strictly by hand.',
    cta: 'Discuss a retainer',
    accent: 'frosted' as const,
  },
  {
    title: 'Remote / Embedded Role',
    kicker: 'Full-Time or Contract',
    description:
      'Joining a Web2 or Web3 product team as a hybrid content strategist, ghostwriter, and motion designer.',
    cta: 'Reach out about a role',
    accent: 'frosted' as const,
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [aboutMascotHovered, setAboutMascotHovered] = useState(false);
  const [contactContext, setContactContext] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerCopied, setFooterCopied] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const openContact = (context?: string) => {
    setContactContext(context);
    setContactOpen(true);
    setMobileMenuOpen(false);
  };

  const openResume = () => {
    setResumeOpen(true);
    setMobileMenuOpen(false);
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const handleCopyFooterEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setFooterCopied(true);
      window.setTimeout(() => setFooterCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setFooterCopied(true);
      window.setTimeout(() => setFooterCopied(false), 2200);
    }
  };

  const hasAvatar = Boolean(PROFILE_AVATAR_URL.trim().length > 0 && !avatarError);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F7F8FC] text-[#111318]">
        {/* Ambient Electric Daylight Radial Pastel Mesh Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-32 -top-24 h-[460px] w-[460px] rounded-full bg-[#2563EB]/10 blur-[120px]" />
          <div className="absolute -right-24 top-28 h-[420px] w-[420px] rounded-full bg-[#FF6B2C]/10 blur-[120px]" />
          <div className="absolute left-1/2 top-[48%] h-[380px] w-[520px] -translate-x-1/2 rounded-full bg-[#A3E635]/10 blur-[130px]" />
        </div>

        {/* ================================================================
            A. STICKY FROSTED-GLASS NAVBAR
           ================================================================ */}
        <header className="sticky top-3 z-40 mx-auto max-w-6xl px-4 sm:top-4 sm:px-6">
          <div className="glossy-glass flex items-center justify-between gap-4 rounded-full px-4 py-2.5 sm:px-6 sm:py-3">
            {/* Left: Editorial Serif Wordmark */}
            <a
              href="#top"
              className="font-serif text-3xl leading-none tracking-tight text-[#111318] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
            >
              zum.
            </a>

            {/* Center (desktop): Clean single-line anchor links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 text-sm font-medium text-[#111318]/75 md:flex"
            >
              <a
                href="#work"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111318]"
              >
                Work
              </a>
              <a
                href="#services"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111318]"
              >
                Services
              </a>
              <a
                href="#about"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111318]"
              >
                About
              </a>
              <a
                href="#ways-to-work"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#111318]"
              >
                Ways to Work
              </a>
            </nav>

            {/* Right: Glossy 3D Cobalt CTA + Mobile Menu Trigger */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => openContact('Direct Inquiry')}
                className="glossy-cobalt-btn rounded-full px-4 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 cursor-pointer sm:px-5 sm:py-2.5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Work with me
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                className="glossy-frosted-btn flex h-9 w-9 items-center justify-center rounded-full text-[#111318] md:hidden cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Compact Mobile Dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Mobile navigation"
                className="glossy-glass mt-2 flex flex-col gap-1 rounded-3xl p-3 md:hidden"
              >
                {[
                  { label: 'Work', href: '#work' },
                  { label: 'Services', href: '#services' },
                  { label: 'About', href: '#about' },
                  { label: 'Ways to Work', href: '#ways-to-work' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl px-4 py-2.5 text-sm font-semibold text-[#111318]/85 transition-colors hover:bg-white/75 hover:text-[#111318]"
                  >
                    {link.label}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main id="top">
          {/* ==============================================================
              B. COMPACT EDITORIAL HERO
             ============================================================== */}
          <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-16">
            {/* Discipline Pill Badge */}
            <div className="flex justify-center">
              <div className="glossy-glass inline-flex items-center rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#111318] sm:px-5 sm:py-2 sm:text-xs">
                WRITING • ANIMATION • MOTION GRAPHICS
              </div>
            </div>

            {/* Main Positioning Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-7 max-w-5xl text-center font-serif text-[2.7rem] leading-[1.06] tracking-[-0.025em] text-[#111318] [text-wrap:balance] sm:text-6xl md:text-[4.8rem] md:leading-[1.03]"
            >
              Turn{' '}
              <span className="font-sans font-extrabold tracking-[-0.035em] text-[#2563EB] drop-shadow-[0_2px_16px_rgba(37,99,235,0.2)]">
                Skeptical Cold Traffic
              </span>{' '}
              Into{' '}
              <span className="italic font-semibold text-[#FF6B2C] underline decoration-[#A3E635] decoration-[4px] underline-offset-8">
                Believers.
              </span>
            </motion.h1>

            {/* Conversion Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-7 max-w-3xl text-center text-base leading-relaxed text-[#111318]/78 sm:text-lg md:text-[1.15rem]"
            >
              I help brands win over cold audiences using writing, animation, and motion graphics
              by exposing why past solutions failed, confirming what buyers already suspected was
              the real problem, and making your product the obvious answer.
            </motion.p>

            {/* Hero CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href="#work"
                className="glossy-dark-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white whitespace-nowrap sm:px-8 sm:text-[15px]"
              >
                <span>See The Work</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="glossy-frosted-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-[#111318] whitespace-nowrap sm:px-8 sm:text-[15px]"
              >
                <span>Work With Me</span>
                <ArrowRight className="h-4 w-4 text-[#2563EB]" />
              </a>
            </motion.div>
          </section>

          {/* ==============================================================
              B2. "HOW COLD TRAFFIC CONVERTS" (3-STEP METHOD SECTION)
             ============================================================== */}
          <section
            id="method"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-14 pt-4 sm:px-6 sm:pb-20 sm:pt-6"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                The 3-Step Method
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#111318] [text-wrap:balance] sm:text-5xl">
                How Cold Traffic Converts
              </h2>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {COLD_TRAFFIC_STEPS.map((item, idx) => (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.32, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="glossy-card group relative flex flex-col overflow-hidden rounded-[28px] p-6 sm:p-7"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.glowClass}`}
                  />
                  <div className="relative flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-11 min-w-11 items-center justify-center rounded-2xl border-[1.5px] border-[#111318] px-3 font-mono text-sm font-bold tabular-nums ${item.badgeClass}`}
                      >
                        {item.number}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#111318]/55">
                        {item.kicker}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-[1.7rem] leading-tight tracking-tight text-[#111318]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#111318]/75 sm:text-[15px]">
                      {item.copy}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ==============================================================
              C. GLOSSY MARQUEE TICKER
             ============================================================== */}
          <section aria-label="Featured brands and disciplines" className="py-4">
            <div className="relative overflow-hidden border-y-[1.5px] border-[#111318] bg-gradient-to-r from-[#1d4ed8] via-[#2563EB] to-[#1e40af] py-3.5 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),inset_0_-1.5px_0_rgba(17,19,24,0.25),0_12px_28px_-12px_rgba(37,99,235,0.45)]">
              <div className="animate-marquee flex items-center">
                {[0, 1].map((loopIndex) => (
                  <div
                    key={loopIndex}
                    aria-hidden={loopIndex === 1}
                    className="flex shrink-0 items-center"
                  >
                    {MARQUEE_ITEMS.map((item) => (
                      <div key={`${loopIndex}-${item}`} className="flex items-center">
                        <span className="px-5 font-mono text-xs font-semibold tracking-[0.16em] text-white sm:px-7 sm:text-sm">
                          {item}
                        </span>
                        <span className="text-[#A3E635]" aria-hidden="true">
                          •
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ==============================================================
              D. "WHAT I DO" — 4 CORE PILLARS
             ============================================================== */}
          <section
            id="services"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                Capabilities
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#111318] sm:text-5xl">
                What I Do
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#111318]/70 sm:text-lg">
                End-to-end narrative and visual production, from the hook to the final render.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.title}
                    className="glossy-card overflow-hidden rounded-[26px] p-6 sm:p-8"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${pillar.tintGlow}`}
                    />
                    <div className="relative">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[1.5px] border-[#111318] ${pillar.badgeClass}`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={2.2} />
                      </div>
                      <h3 className="mt-5 text-xl font-bold tracking-tight text-[#111318] sm:text-2xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#111318]/72 sm:text-[15px]">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* ==============================================================
              E. "SELECTED WORK" — MAIN PORTFOLIO SHOWCASE
             ============================================================== */}
          <section
            id="work"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                  Portfolio Showcase
                </p>
                <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#111318] sm:text-5xl">
                  Selected Work
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#111318]/70 sm:text-lg">
                  Threads, motion commercials, and product explainers live on X.
                </p>
              </div>

              {/* Glossy Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTER_OPTIONS.map((category) => {
                  const isSelected = activeFilter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveFilter(category)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                        isSelected
                          ? 'glossy-cobalt-btn text-white'
                          : 'glossy-frosted-btn text-[#111318]/75 hover:text-[#111318]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive 2-column grid (First card spans full width on desktop when featured) */}
            <motion.div
              layout
              className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => {
                  const isFeatured =
                    index === 0 && (filteredProjects.length === 1 || filteredProjects.length % 2 === 1);

                  return (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className={`glossy-card group flex flex-col overflow-hidden rounded-[28px] p-4 sm:p-5 ${
                        isFeatured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-7 lg:p-6' : ''
                      }`}
                    >
                      {/* 16:9 Glossy Rounded Preview Frame */}
                      <div className={isFeatured ? 'lg:col-span-7' : ''}>
                        <ProjectArtwork
                          artId={project.artId}
                          title={project.title}
                          thumbnailUrl={project.thumbnailUrl}
                          mediaKind={project.mediaKind}
                        />
                      </div>

                      {/* Card Content */}
                      <div
                        className={`flex flex-1 flex-col pt-5 ${
                          isFeatured ? 'lg:col-span-5 lg:pt-0' : ''
                        }`}
                      >
                        {/* Top Format Badge Pill */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full border border-[#111318]/15 bg-white/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#111318] shadow-[inset_0_1px_0_#fff]">
                            {project.formatBadge}
                          </span>
                          {isFeatured && (
                            <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                              Featured
                            </span>
                          )}
                        </div>

                        {/* Project Title */}
                        <h3
                          className={`mt-3.5 font-serif leading-tight tracking-tight text-[#111318] ${
                            isFeatured ? 'text-3xl sm:text-[2.15rem]' : 'text-2xl sm:text-[1.75rem]'
                          }`}
                        >
                          {project.title}
                        </h3>

                        {/* Crisp Monospace "What I Handled" Role Tag */}
                        <p className="mt-1.5 font-mono text-xs font-medium text-[#2563EB]">
                          {project.roleTag}
                        </p>

                        {/* Sharp Description */}
                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#111318]/72 sm:text-[15px]">
                          {project.description}
                        </p>

                        {/* Direct Open on X CTA */}
                        <div className="mt-auto pt-5">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glossy-frosted-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-[#111318] whitespace-nowrap hover:text-[#2563EB] sm:text-sm"
                          >
                            <span>Open on X</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* ==============================================================
              F. "HOW WE WORK" — CLEAN 3-STEP FLOW
             ============================================================== */}
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                Process
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#111318] sm:text-5xl">
                How We Work
              </h2>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="glossy-card flex flex-col rounded-[26px] p-6 sm:p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-[1.5px] border-[#111318] bg-gradient-to-b from-white to-[#edf2ff] font-mono text-sm font-bold tabular-nums text-[#2563EB] shadow-[inset_0_1.5px_0_#fff,0_4px_12px_rgba(37,99,235,0.12)]">
                    {item.step}
                  </span>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#111318]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#111318]/72 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ==============================================================
              G. "HUMAN STRATEGY. AI SPEED." + CREATIVE TAKES
             ============================================================== */}
          <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                Creative Philosophy
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#111318] sm:text-5xl">
                Human Strategy. <span className="italic text-[#2563EB]">AI Speed.</span>
              </h2>
            </div>

            {/* 2-Column Glossy Contrast Cards */}
            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Left Card: Warm Frosted Glass */}
              <div className="glossy-card overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fffaf5]/92 via-white/82 to-[#ffedd5]/65 p-7 sm:p-9">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#111318]/15 bg-white/90 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#111318] shadow-[inset_0_1px_0_#fff]">
                  <PenTool className="h-3.5 w-3.5 text-[#FF6B2C]" />
                  <span>Hand-Crafted Narrative</span>
                </div>
                <h3 className="mt-5 font-serif text-3xl leading-tight text-[#111318] sm:text-[2.1rem]">
                  100% Human Writing &amp; Strategy
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#111318]/75 sm:text-base">
                  Positioning, research, ghostwritten threads, and ad hooks are written strictly by
                  hand so your brand never sounds templated.
                </p>
              </div>

              {/* Right Card: Cobalt Frosted Glass */}
              <div className="relative overflow-hidden rounded-[28px] border-[1.5px] border-[#111318] bg-gradient-to-br from-[#3b82f6] via-[#2563EB] to-[#1d4ed8] p-7 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.68),0_20px_42px_-16px_rgba(37,99,235,0.48),0_4px_0_0_#111318] transition-transform duration-200 hover:-translate-y-1 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/18 blur-3xl"
                />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-white backdrop-blur-md">
                    <Wand2 className="h-3.5 w-3.5 text-[#A3E635]" />
                    <span>High-Velocity Visuals</span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl leading-tight text-white sm:text-[2.1rem]">
                    Modern Motion &amp; AI Production
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/88 sm:text-base">
                    Sharp scripts paired with motion design and AI video workflows to ship
                    commercial-grade explainers without agency turnaround times.
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Slightly Tilted Glossy Sticky-Note Cards */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CREATIVE_TAKES.map((take) => (
                <div
                  key={take.tag}
                  className={`rounded-[24px] border-[1.5px] border-[#111318]/18 bg-gradient-to-br ${take.bg} p-6 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.96),0_14px_28px_-14px_rgba(17,19,24,0.16),0_3px_0_0_rgba(17,19,24,0.08)] backdrop-blur-xl transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-1 ${take.tilt}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${take.dotColor}`} aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold text-[#111318]/60">
                      {take.tag}
                    </span>
                  </div>
                  <p className="mt-3.5 font-serif text-2xl italic leading-snug text-[#111318]">
                    “{take.quote}”
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ==============================================================
              H. COMPACT "ABOUT" GLOSSY CARD
             ============================================================== */}
          <section
            id="about"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
          >
            <div className="glossy-glass relative overflow-hidden rounded-[32px] p-6 sm:p-10 md:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#2563EB]/12 blur-3xl"
              />
              <div className="relative flex flex-col items-start gap-7 md:flex-row md:items-center md:gap-10">
                {/* Left: Circular Glossy Avatar Frame or Cobalt-Glass ZUM Monogram */}
                <div className="shrink-0">
                  {hasAvatar ? (
                    <div className="relative h-32 w-32 overflow-hidden rounded-full border-[2px] border-[#111318] bg-gradient-to-br from-[#6096ff] via-[#2563EB] to-[#17389c] p-1.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.75),0_16px_32px_-10px_rgba(37,99,235,0.5),0_4px_0_0_#111318] sm:h-36 sm:w-36">
                      <div className="h-full w-full overflow-hidden rounded-full border-[2px] border-white/85 bg-[#b8b8b8] shadow-inner">
                        <img
                          src={PROFILE_AVATAR_URL}
                          alt="Tongzum Joshua"
                          referrerPolicy="no-referrer"
                          onError={() => setAvatarError(true)}
                          className="h-full w-full rounded-full object-cover object-center"
                        />
                      </div>
                    </div>
                  ) : (
                    <div
                      aria-label="ZUM monogram badge"
                      className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-[2px] border-[#111318] bg-gradient-to-br from-[#6096ff] via-[#2563EB] to-[#17389c] shadow-[inset_0_2px_0_rgba(255,255,255,0.75),0_16px_32px_-10px_rgba(37,99,235,0.5),0_4px_0_0_#111318] sm:h-32 sm:w-32"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 top-1.5 h-10 rounded-full bg-gradient-to-b from-white/45 to-transparent"
                      />
                      <span className="relative font-serif text-3xl tracking-tight text-white drop-shadow-[0_2px_8px_rgba(17,19,24,0.35)] sm:text-4xl">
                        ZUM
                      </span>
                    </div>
                  )}
                </div>

                {/* Right: Editorial Bio */}
                <div className="flex-1">
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                    Tongzum Joshua
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl tracking-tight text-[#111318] sm:text-4xl">
                    Behind the work
                  </h2>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#111318]/78 sm:text-base">
                    Most teams split their story across a strategist, a writer, and a video editor,
                    losing the punch in the handoff. I handle the full creative arc myself: finding
                    the sharpest angle, writing every word by hand, and animating the final ad or
                    explainer. Whether it’s a privacy protocol, a prediction market, or a consumer
                    fintech app, my goal is the same: make people understand it fast and care enough
                    to act.
                  </p>

                  {/* Interactive Resume Spotlight Mini-Card with Peeking Mascot */}
                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={openResume}
                      onMouseEnter={() => setAboutMascotHovered(true)}
                      onMouseLeave={() => setAboutMascotHovered(false)}
                      className="glossy-card group relative flex w-full max-w-md items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#111318] bg-gradient-to-b from-[#6095ff] to-[#2563EB] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.68),0_8px_18px_-6px_rgba(37,99,235,0.45)]">
                          <FileText className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                            Creative Dossier &amp; PDF
                          </span>
                          <span className="block text-base font-bold tracking-tight text-[#111318]">
                            View My Resume
                          </span>
                          <span className="block text-xs text-[#111318]/65">
                            Experience, skills &amp; campaign highlights
                          </span>
                        </div>
                      </div>

                      {/* Peeking Animated Mascot perched on the card edge */}
                      <div className="relative -mt-14 -mb-2 shrink-0 pr-1">
                        <ResumeMascot hovered={aboutMascotHovered} size="sm" showBubble />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ==============================================================
              I. "WAYS TO WORK TOGETHER" (3 ENGAGEMENT CARDS)
             ============================================================== */}
          <section
            id="ways-to-work"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
          >
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                Engagement Models
              </p>
              <h2 className="mt-2 font-serif text-4xl tracking-tight text-[#111318] sm:text-5xl">
                Ways to Work Together
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#111318]/70 sm:text-lg">
                Built for founders shipping products and teams hiring sharp creative talent.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {ENGAGEMENT_OPTIONS.map((option) => (
                <article
                  key={option.title}
                  className="glossy-card flex flex-col rounded-[28px] p-6 sm:p-7"
                >
                  <p className="font-mono text-xs font-semibold text-[#2563EB]">
                    {option.kicker}
                  </p>
                  <h3 className="mt-3 font-serif text-[1.85rem] leading-tight tracking-tight text-[#111318]">
                    {option.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#111318]/72 sm:text-[15px]">
                    {option.description}
                  </p>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => openContact(option.title)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold whitespace-nowrap cursor-pointer ${
                        option.accent === 'cobalt'
                          ? 'glossy-cobalt-btn text-white'
                          : 'glossy-frosted-btn text-[#111318]'
                      }`}
                    >
                      <span>{option.cta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>

        {/* ================================================================
            J. OVERSIZED GLOSSY EDITORIAL FOOTER
           ================================================================ */}
        <footer id="contact" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14">
          <div className="relative overflow-hidden rounded-[36px] border-[1.5px] border-[#111318] bg-gradient-to-br from-[#2563EB] via-[#1d4ed8] to-[#111a44] px-6 pb-6 pt-12 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.58),0_28px_60px_-20px_rgba(29,78,216,0.55),0_5px_0_0_#111318] sm:px-10 sm:pt-16 md:px-14">
            {/* Specular gloss highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-white/18 via-white/5 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#A3E635]/18 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-[#FF6B2C]/20 blur-3xl"
            />

            <div className="relative z-10 max-w-3xl">
              <h2 className="font-serif text-4xl leading-[1.08] tracking-tight text-white [text-wrap:balance] sm:text-6xl">
                Have a product people need to understand?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Available for remote roles, ghostwriting retainers, and product launch commercials.
              </p>

              {/* Glossy Action Buttons Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {/* Telegram */}
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#111318] bg-white px-5 py-3 text-xs font-bold text-[#111318] shadow-[inset_0_1.5px_0_#fff,0_10px_24px_-8px_rgba(0,0,0,0.35),0_3px_0_0_#111318] transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                >
                  <Send className="h-4 w-4 text-[#2563EB]" />
                  <span>Telegram · @Tongzum_joshua1</span>
                </a>

                {/* X (Twitter) */}
                <a
                  href={X_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-5 py-3 text-xs font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/22 sm:text-sm"
                >
                  <span className="font-mono text-sm">𝕏</span>
                  <span>X · @Ox_Joshyy</span>
                </a>

                {/* Email + One-Tap Copy */}
                <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/35 bg-white/14 p-1.5 pl-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-md">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:underline sm:text-sm"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#A3E635]" />
                    <span className="font-mono">{EMAIL_ADDRESS}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyFooterEmail}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      footerCopied
                        ? 'bg-[#A3E635] text-[#111318]'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    {footerCopied ? (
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

                {/* Resume Button — opens Interactive Creative Dossier Modal */}
                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-4 py-3 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/25 cursor-pointer sm:text-sm"
                >
                  <FileText className="h-3.5 w-3.5 text-[#A3E635]" />
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Giant Edge-to-Edge Editorial Serif Wordmark + Copyright */}
            <div className="relative z-10 mt-12 flex flex-col justify-between gap-4 border-t border-white/20 pt-6 sm:mt-16 sm:flex-row sm:items-end">
              <div className="font-serif text-[5.5rem] leading-[0.82] tracking-[-0.04em] text-white sm:text-[8.5rem] md:text-[10.5rem]">
                zum.
              </div>
              <p className="pb-1 font-mono text-xs text-white/75 sm:text-sm">
                © 2026 Tongzum Joshua
              </p>
            </div>
          </div>
        </footer>

        {/* Floating Bottom-Right Mascot Resume Dock */}
        <FloatingResumeDock onOpenResume={openResume} />

        {/* Interactive Creative Dossier Resume Modal */}
        <ResumeDossierModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onOpenContact={() => openContact('From Creative Dossier')}
          resumeUrl={RESUME_URL}
        />

        {/* Frosted-Glass Contact Modal */}
        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
          onOpenResume={openResume}
          contextNote={contactContext}
          resumeUrl={RESUME_URL}
        />
      </div>
    </MotionConfig>
  );
}
