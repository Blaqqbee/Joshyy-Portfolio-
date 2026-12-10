import React, { useState } from 'react';
import {
  Play,
  FileText,
  Sparkles,
  Shield,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  CreditCard,
  Layers,
} from 'lucide-react';

export type ProjectArtId =
  | 'gloam'
  | 'sight-hood'
  | 'gno-land'
  | 'monica-cash'
  | 'four-sales'
  | 'bitget-wallet'
  | 'tangem'
  | 'cold-video'
  | 'copy-campaign';

interface ProjectArtworkProps {
  artId: ProjectArtId;
  title: string;
  thumbnailUrl?: string;
  mediaKind: 'video' | 'thread' | 'motion';
}

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({
  artId,
  title,
  thumbnailUrl,
  mediaKind,
}) => {
  const [imgError, setImgError] = useState(false);

  const showImage = Boolean(thumbnailUrl && thumbnailUrl.trim().length > 0 && !imgError);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-[1.5px] border-[#111318]/15 bg-[#0f1320] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45)]">
      {showImage ? (
        <img
          src={thumbnailUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {artId === 'gloam' && <GloamArtwork />}
          {artId === 'sight-hood' && <SightHoodArtwork />}
          {artId === 'gno-land' && <GnoLandArtwork />}
          {artId === 'monica-cash' && <MonicaCashArtwork />}
          {artId === 'four-sales' && <FourSalesArtwork />}
          {artId === 'bitget-wallet' && <BitgetWalletArtwork />}
          {artId === 'tangem' && <TangemArtwork />}
          {artId === 'cold-video' && <ColdVideoArtwork />}
          {artId === 'copy-campaign' && <CopyCampaignArtwork />}
        </div>
      )}

      {/* Subtle glossy specular glass top gleam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/18 via-white/5 to-transparent"
      />

      {/* Frosted Play / Thread / Motion indicator badge */}
      <div className="pointer-events-none absolute bottom-3.5 right-3.5 flex items-center gap-1.5 rounded-full border border-white/55 bg-white/80 px-3 py-1.5 text-[11px] font-mono font-medium text-[#111318] shadow-[0_6px_18px_rgba(17,19,24,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md">
        {mediaKind === 'video' && (
          <>
            <Play className="h-3 w-3 fill-[#FF6B2C] text-[#FF6B2C]" />
            <span>Play on X</span>
          </>
        )}
        {mediaKind === 'motion' && (
          <>
            <Sparkles className="h-3 w-3 text-[#2563EB]" />
            <span>Motion Reel</span>
          </>
        )}
        {mediaKind === 'thread' && (
          <>
            <FileText className="h-3 w-3 text-[#2563EB]" />
            <span>Read Thread</span>
          </>
        )}
      </div>
    </div>
  );
};

/* 1. Gloam — Deep midnight-blue glossy shield & vault with glowing privacy nodes */
function GloamArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_24%_22%,#1d3b8a_0%,#0b1530_52%,#060a18_100%)] p-5">
      {/* Subtle architectural grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="gloam-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#60a5fa" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gloam-grid)" />
      </svg>

      {/* Ambient glowing privacy aura */}
      <div className="absolute h-44 w-44 rounded-full bg-[#2563EB]/35 blur-3xl" />
      <div className="absolute right-10 top-6 h-24 w-24 rounded-full bg-[#38bdf8]/20 blur-2xl" />

      {/* Connecting privacy nodes SVG */}
      <svg
        viewBox="0 0 480 270"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="240" cy="135" r="96" stroke="url(#gloam-ring)" strokeWidth="1.2" strokeDasharray="5 6" />
        <circle cx="240" cy="135" r="68" stroke="rgba(147,197,253,0.28)" strokeWidth="1" />
        <path d="M96 76 L178 112" stroke="rgba(147,197,253,0.45)" strokeWidth="1.25" strokeDasharray="3 4" />
        <path d="M386 78 L302 112" stroke="rgba(147,197,253,0.45)" strokeWidth="1.25" strokeDasharray="3 4" />
        <path d="M108 202 L182 162" stroke="rgba(147,197,253,0.4)" strokeWidth="1.25" strokeDasharray="3 4" />
        <path d="M372 200 L298 162" stroke="rgba(147,197,253,0.4)" strokeWidth="1.25" strokeDasharray="3 4" />

        {/* Glowing node points */}
        {[
          { cx: 96, cy: 76, r: 6 },
          { cx: 386, cy: 78, r: 6 },
          { cx: 108, cy: 202, r: 5 },
          { cx: 372, cy: 200, r: 5 },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.cx} cy={node.cy} r={node.r + 6} fill="rgba(56,189,248,0.16)" />
            <circle cx={node.cx} cy={node.cy} r={node.r} fill="#60A5FA" stroke="#E0F2FE" strokeWidth="1.5" />
          </g>
        ))}

        <defs>
          <linearGradient id="gloam-ring" x1="144" y1="39" x2="336" y2="231" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93C5FD" stopOpacity="0.6" />
            <stop offset="1" stopColor="#2563EB" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center glossy vaulted glass shield */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-[26px] border border-white/35 bg-gradient-to-br from-[#3b82f6]/55 via-[#1d4ed8]/45 to-[#0b1530]/80 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.65),0_20px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-28 sm:w-28">
          <div className="absolute inset-2 rounded-[18px] border border-white/20 bg-gradient-to-b from-white/15 to-transparent" />
          <Shield className="relative h-11 w-11 text-white drop-shadow-[0_4px_14px_rgba(96,165,250,0.85)] sm:h-12 sm:w-12" strokeWidth={1.75} />
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-full border border-blue-200/30 bg-[#0b1530]/80 px-3.5 py-1 font-mono text-[10px] tracking-wider text-blue-100 backdrop-blur-md">
          <span>ZK VAULT</span>
          <span className="text-blue-400">•</span>
          <span>SHIELDED STATE</span>
        </div>
      </div>

      {/* Corner floating encrypted tags */}
      <div className="absolute left-4 top-4 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] text-blue-100/90 backdrop-blur-md">
        0x7f•••9a2e
      </div>
      <div className="absolute right-4 top-4 rounded-lg border border-sky-300/30 bg-sky-400/15 px-2.5 py-1 font-mono text-[10px] text-sky-100 backdrop-blur-md">
        ZK-PROOF OK
      </div>
    </div>
  );
}

/* 2. Sight Hood — Emerald & tangerine glossy UP/DOWN prediction pulse badges */
function SightHoodArtwork() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_18%_20%,#0f2c27_0%,#0c171b_52%,#171319_100%)] p-5">
      {/* Glow accents */}
      <div className="absolute -left-8 top-4 h-36 w-36 rounded-full bg-emerald-400/25 blur-3xl" />
      <div className="absolute -right-8 bottom-4 h-36 w-36 rounded-full bg-[#FF6B2C]/30 blur-3xl" />

      {/* Background probability curve */}
      <svg
        viewBox="0 0 480 270"
        className="absolute inset-0 h-full w-full opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 0 198 C 75 188, 120 120, 190 135 C 255 148, 305 72, 378 96 C 425 112, 452 64, 480 54"
          stroke="url(#sight-line)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M 0 198 C 75 188, 120 120, 190 135 C 255 148, 305 72, 378 96 C 425 112, 452 64, 480 54 L 480 270 L 0 270 Z"
          fill="url(#sight-fill)"
        />
        <defs>
          <linearGradient id="sight-line" x1="0" y1="198" x2="480" y2="54" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34D399" />
            <stop offset="0.55" stopColor="#A3E635" />
            <stop offset="1" stopColor="#FF6B2C" />
          </linearGradient>
          <linearGradient id="sight-fill" x1="240" y1="54" x2="240" y2="270" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34D399" stopOpacity="0.22" />
            <stop offset="1" stopColor="#0c171b" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top micro header */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-medium text-white/90 backdrop-blur-md">
          ONCHAIN AMM
        </span>
        <span className="font-mono text-[10px] text-emerald-300/90">NON-CUSTODIAL</span>
      </div>

      {/* Center UP / DOWN glossy pulse pills */}
      <div className="relative z-10 my-auto flex items-center justify-center gap-3.5 sm:gap-5">
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-200/60 bg-gradient-to-b from-emerald-400 to-emerald-600 px-4 py-3 text-[#062117] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_14px_28px_rgba(16,185,129,0.42)]">
          <TrendingUp className="h-5 w-5" strokeWidth={2.4} />
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-80">Call</div>
            <div className="text-base font-extrabold leading-none">UP 64%</div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-orange-200/65 bg-gradient-to-b from-[#ff8f5c] to-[#FF6B2C] px-4 py-3 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),0_14px_28px_rgba(255,107,44,0.42)]">
          <TrendingDown className="h-5 w-5" strokeWidth={2.4} />
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-wider opacity-85">Put</div>
            <div className="text-base font-extrabold leading-none">DOWN 36%</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2 font-mono text-[10px] text-white/65">
        <span>CATEGORICAL MARKETS</span>
        <span>•</span>
        <span>INSTANT SETTLEMENT</span>
      </div>
    </div>
  );
}

/* 3. Gno.land — Editorial frosted-glass code-block motif with crisp cobalt Gno.land label */
function GnoLandArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_80%_18%,#dbeafe_0%,#eff4ff_42%,#e8edf8_100%)] p-5">
      {/* Cobalt & soft slate glows */}
      <div className="absolute -left-10 -bottom-10 h-44 w-44 rounded-full bg-[#2563EB]/20 blur-3xl" />
      <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-indigo-400/20 blur-2xl" />

      {/* Frosted glass code window */}
      <div className="relative z-10 w-full max-w-[360px] rounded-2xl border-[1.5px] border-[#111318]/15 bg-white/82 p-4 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.98),0_18px_36px_-14px_rgba(37,99,235,0.28)] backdrop-blur-xl">
        <div className="mb-3 flex items-center justify-between border-b border-[#111318]/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#111318]/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#111318]/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
          </div>
          <span className="rounded-full border border-[#111318] bg-gradient-to-b from-[#4f84ff] to-[#2563EB] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
            Gno.land
          </span>
        </div>

        <div className="space-y-1.5 font-mono text-[11px] leading-relaxed text-[#111318]/80">
          <div>
            <span className="text-[#2563EB] font-semibold">package</span>{' '}
            <span className="font-semibold text-[#111318]">composable</span>
          </div>
          <div className="text-[#111318]/55">
            <span className="text-[#2563EB]">import</span> &quot;gno.land/p/demo/avl&quot;
          </div>
          <div className="pt-1">
            <span className="text-[#2563EB] font-semibold">func</span>{' '}
            <span className="font-semibold text-[#111318]">Compose</span>
            <span>(realm string) &#123;</span>
          </div>
          <div className="pl-4 text-[#111318]/70">
            state.<span className="text-[#2563EB]">VerifyOnChain</span>(realm)
          </div>
          <div>&#125;</div>
        </div>
      </div>
    </div>
  );
}

/* 4. Monica Cash — Glossy sky-blue & lime floating virtual card and currency swap arrows */
function MonicaCashArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_15%_20%,#0ea5e9_0%,#0369a1_48%,#0c2340_100%)] p-5">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-[#A3E635]/35 blur-3xl" />
      <div className="absolute -left-8 bottom-0 h-32 w-32 rounded-full bg-sky-300/35 blur-2xl" />

      <div className="relative z-10 flex items-center gap-3.5 sm:gap-5">
        {/* Floating Glossy Virtual USD Card */}
        <div className="relative w-44 -rotate-3 rounded-2xl border border-white/50 bg-gradient-to-br from-white/30 via-sky-300/25 to-white/10 p-3.5 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.85),0_20px_35px_rgba(6,24,48,0.45)] backdrop-blur-xl sm:w-52">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-sky-100">VIRTUAL USD</span>
            <CreditCard className="h-4 w-4 text-[#A3E635]" />
          </div>
          <div className="mt-5 font-mono text-xs tracking-widest text-white/90">•••• 4829</div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-white/85">Monica Cash</span>
            <span className="rounded-full bg-[#A3E635] px-2 py-0.5 font-mono text-[9px] font-bold text-[#111318]">
              INSTANT
            </span>
          </div>
        </div>

        {/* Glossy Currency Swap Badge */}
        <div className="flex flex-col items-center gap-2">
          <div className="rounded-full border border-[#111318]/25 bg-white/90 px-3 py-1 font-mono text-[11px] font-bold text-[#111318] shadow-[inset_0_1px_0_#fff,0_8px_18px_rgba(0,0,0,0.2)]">
            USDT
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#111318] bg-gradient-to-b from-[#c7f562] to-[#A3E635] text-[#111318] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.8),0_8px_18px_rgba(163,230,53,0.45)]">
            <ArrowLeftRight className="h-4 w-4" strokeWidth={2.4} />
          </div>
          <div className="rounded-full border border-white/40 bg-[#0c2340]/85 px-3 py-1 font-mono text-[11px] font-bold text-[#A3E635] backdrop-blur-md">
            ₦ NGN
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. Four Sales 3D Commercial — Bold tangerine & cobalt 3D glossy pills displaying Content • Hope • Value • Impulse */
function FourSalesArtwork() {
  const pills = [
    { label: 'Content', variant: 'cobalt', rotate: '-rotate-3' },
    { label: 'Hope', variant: 'tangerine', rotate: 'rotate-2' },
    { label: 'Value', variant: 'tangerine', rotate: '-rotate-2' },
    { label: 'Impulse', variant: 'cobalt', rotate: 'rotate-3' },
  ] as const;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_25%_20%,#fff1eb_0%,#f3f6ff_52%,#e5ecff_100%)] p-5">
      <div className="absolute -left-6 top-2 h-36 w-36 rounded-full bg-[#FF6B2C]/22 blur-3xl" />
      <div className="absolute -right-6 bottom-2 h-36 w-36 rounded-full bg-[#2563EB]/22 blur-3xl" />

      <div className="relative z-10 mb-3 flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#111318]/65 uppercase">
        <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
        <span>Four Sales 3D Framework</span>
      </div>

      <div className="relative z-10 flex max-w-[360px] flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {pills.map((pill) => (
          <span
            key={pill.label}
            className={`${pill.rotate} inline-flex items-center rounded-full border-[1.5px] border-[#111318] px-4 py-2 text-sm font-bold tracking-tight text-white transition-transform duration-300 group-hover:rotate-0 sm:px-5 sm:py-2.5 sm:text-base ${
              pill.variant === 'cobalt'
                ? 'bg-gradient-to-b from-[#5d91ff] via-[#2563EB] to-[#1d4ed8] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),0_10px_20px_-6px_rgba(37,99,235,0.5),0_3px_0_0_#111318]'
                : 'bg-gradient-to-b from-[#ff9768] via-[#FF6B2C] to-[#ea5214] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.72),0_10px_20px_-6px_rgba(255,107,44,0.5),0_3px_0_0_#111318]'
            }`}
          >
            {pill.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 6. Bitget Wallet — Glossy cyan & electric cobalt floating virtual account badge with USD / EUR -> USDC pills */
function BitgetWalletArtwork() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_18%_18%,#06b6d4_0%,#1d4ed8_48%,#0a1638_100%)] p-5">
      <div className="absolute -left-10 top-2 h-40 w-40 rounded-full bg-cyan-300/35 blur-3xl" />
      <div className="absolute -right-8 bottom-0 h-44 w-44 rounded-full bg-[#2563EB]/45 blur-3xl" />

      {/* Subtle grid texture */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-15"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="bitget-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#67e8f9" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bitget-grid)" />
      </svg>

      {/* Floating Virtual Account Glass Badge */}
      <div className="relative z-10 w-full max-w-[330px] rounded-2xl border border-cyan-200/45 bg-gradient-to-br from-white/22 via-cyan-300/12 to-blue-900/35 p-4 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.7),0_20px_40px_rgba(6,18,48,0.5)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-cyan-200/50 bg-cyan-300/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-100">
            VIRTUAL ACCOUNT
          </span>
          <span className="font-mono text-[10px] font-semibold text-white/80">BVN VERIFIED</span>
        </div>

        {/* USD / EUR -> USDC Glowing Glass Pills */}
        <div className="mt-4 flex items-center justify-center gap-2 sm:gap-2.5">
          <span className="rounded-full border border-white/55 bg-gradient-to-b from-white/95 to-cyan-50/90 px-3 py-1.5 font-mono text-xs font-bold text-[#0a1638] shadow-[inset_0_1px_0_#fff,0_8px_18px_rgba(6,182,212,0.35)]">
            USD / EUR
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-200/65 bg-cyan-400/25 font-mono text-xs font-bold text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.65)]">
            →
          </span>
          <span className="rounded-full border border-cyan-200/75 bg-gradient-to-b from-[#22d3ee] via-[#0ea5e9] to-[#2563EB] px-3.5 py-1.5 font-mono text-xs font-extrabold text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.75),0_8px_20px_rgba(34,211,238,0.45)]">
            USDC
          </span>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-white/15 pt-2.5 font-mono text-[10px] text-cyan-100/80">
          <span>BITGET WALLET</span>
          <span>AUTO-CONVERT 1:1</span>
        </div>
      </div>
    </div>
  );
}

/* 7. Tangem — Sleek glossy obsidian-glass hardware card & ring silhouette with subtle tangerine security pulse */
function TangemArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_75%_22%,#262936_0%,#111318_54%,#08090d_100%)] p-5">
      {/* Tangerine security pulse glows */}
      <div className="absolute right-8 top-6 h-36 w-36 rounded-full bg-[#FF6B2C]/28 blur-3xl" />
      <div className="absolute -left-6 bottom-2 h-32 w-32 rounded-full bg-white/10 blur-3xl" />

      {/* Subtle concentric NFC pulse rings */}
      <svg
        viewBox="0 0 480 270"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="315" cy="135" r="78" stroke="#FF6B2C" strokeOpacity="0.22" strokeWidth="1.25" strokeDasharray="4 6" />
        <circle cx="315" cy="135" r="52" stroke="#FF6B2C" strokeOpacity="0.38" strokeWidth="1.25" />
        <circle cx="315" cy="135" r="98" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-6">
        {/* Glossy Obsidian Hardware Card */}
        <div className="relative w-44 -rotate-3 overflow-hidden rounded-2xl border border-white/25 bg-gradient-to-br from-[#2b303f] via-[#14171f] to-[#090b10] p-4 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45),0_22px_38px_rgba(0,0,0,0.65)] sm:w-52">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-xl"
          />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-white/90">
              TANGEM
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B2C] shadow-[0_0_10px_#FF6B2C]" />
          </div>
          <div className="mt-6 flex items-center gap-2">
            <div className="h-6 w-8 rounded-md border border-white/25 bg-gradient-to-br from-white/25 to-white/5" />
            <span className="font-mono text-[10px] text-white/60">NFC EAL6+</span>
          </div>
          <div className="mt-3 font-mono text-[9px] tracking-wider text-[#ff9d73]">
            SEEDLESS BACKUP
          </div>
        </div>

        {/* Sleek Obsidian Hardware Ring Silhouette */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-[10px] border-[#1e222d] bg-transparent shadow-[0_0_0_1.5px_rgba(255,255,255,0.3),0_14px_28px_rgba(0,0,0,0.7),inset_0_2px_6px_rgba(255,107,44,0.45)] sm:h-24 sm:w-24 sm:border-[12px]">
            <div className="h-2.5 w-2.5 rounded-full bg-[#FF6B2C] shadow-[0_0_14px_#FF6B2C]" />
          </div>
          <span className="mt-2.5 rounded-full border border-[#FF6B2C]/40 bg-[#FF6B2C]/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#ffb394] backdrop-blur-md">
            TAP &amp; SIGN
          </span>
        </div>
      </div>
    </div>
  );
}

/* 8. Cold Traffic Video / Motion: Glossy kinetic storyboard & motion timeline frame */
function ColdVideoArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_20%_22%,#1d4ed8_0%,#111833_54%,#090c17_100%)] p-5">
      <div className="absolute -left-8 top-4 h-40 w-40 rounded-full bg-[#FF6B2C]/30 blur-3xl" />
      <div className="absolute -right-8 bottom-2 h-40 w-40 rounded-full bg-[#38bdf8]/25 blur-3xl" />

      <div className="relative z-10 w-full max-w-[340px] rounded-2xl border border-white/25 bg-white/10 p-4 text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.5),0_22px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#FF6B2C]/55 bg-[#FF6B2C]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-orange-100">
            00:03 HOOK
          </span>
          <span className="font-mono text-[10px] text-blue-200/80">60FPS MOTION</span>
        </div>

        <div className="mt-4 flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/40 bg-gradient-to-b from-[#ff9666] to-[#FF6B2C] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.7),0_10px_22px_rgba(255,107,44,0.45)]">
            <Play className="h-5 w-5 fill-white text-white" />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-2.5 w-4/5 rounded-full bg-gradient-to-r from-white/90 to-blue-200/40" />
            <div className="h-2 w-3/5 rounded-full bg-white/30" />
          </div>
        </div>

        {/* Kinetic Timeline Bars */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-1/3 rounded-full bg-[#FF6B2C]" />
            <div className="h-2 w-1/2 rounded-full bg-[#60A5FA]" />
            <div className="h-2 flex-1 rounded-full bg-[#A3E635]" />
          </div>
          <div className="flex items-center justify-between font-mono text-[9px] text-white/65">
            <span>PATTERN BREAK</span>
            <span>VISUAL PROOF</span>
            <span>CTA</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 9. Copy / Campaign: Glossy editorial conversion script & hook card motif */
function CopyCampaignArtwork() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_82%_18%,#ecfccb_0%,#eff4ff_48%,#e5ecff_100%)] p-5">
      <div className="absolute -left-8 -bottom-8 h-40 w-40 rounded-full bg-[#2563EB]/20 blur-3xl" />
      <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-[#A3E635]/35 blur-2xl" />

      <div className="relative z-10 w-full max-w-[350px] rounded-2xl border-[1.5px] border-[#111318]/15 bg-white/88 p-4 shadow-[inset_0_1.5px_0_#fff,0_18px_36px_-14px_rgba(37,99,235,0.25)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-[#111318]/10 pb-2.5">
          <span className="rounded-full border border-[#111318] bg-gradient-to-b from-[#cbf565] to-[#A3E635] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#111318] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            COPY / CAMPAIGN
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#2563EB]">CONVERSION ANGLE</span>
        </div>

        <div className="mt-3.5 space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-[#FF6B2C]">01</span>
            <span className="text-xs font-bold text-[#111318]">Call out the broken promise</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-[#2563EB]">02</span>
            <span className="text-xs font-semibold text-[#111318]/80">Validate what buyers suspected</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-[#65a30d]">03</span>
            <span className="text-xs font-semibold text-[#111318]/80">Position the obvious answer</span>
          </div>
        </div>
      </div>
    </div>
  );
}
