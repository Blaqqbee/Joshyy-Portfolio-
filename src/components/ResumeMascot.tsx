import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText, X } from 'lucide-react';

interface ResumeMascotCharacterProps {
  hovered?: boolean;
  size?: 'sm' | 'md';
  showBubble?: boolean;
}

/**
 * Playful glossy 3D-styled cobalt & tangerine studio bot / star-plane buddy
 * with specular highlights, blinking eyes, happy hover expression, glowing doc badge,
 * and alternating comic speech bubble ("Click me!" <-> "Click me! 📄", hover -> "Open Resume!").
 */
export const ResumeMascot: React.FC<ResumeMascotCharacterProps> = ({
  hovered = false,
  size = 'md',
  showBubble = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const [altBubble, setAltBubble] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  // Alternate speech bubble text every 2.8s
  useEffect(() => {
    const id = window.setInterval(() => {
      setAltBubble((prev) => !prev);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // Natural blinking rhythm
  useEffect(() => {
    let blinkTimeout: number | undefined;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 150);
    }, 3600);
    return () => {
      window.clearInterval(interval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, []);

  const bubbleLabel = hovered ? 'Open Resume!' : altBubble ? 'Click me! 📄' : 'Click me!';
  const dims = size === 'sm' ? 'h-14 w-14' : 'h-16 w-16';

  const cobaltId = `mascot-cobalt-${uid}`;
  const tangerineId = `mascot-tangerine-${uid}`;
  const visorId = `mascot-visor-${uid}`;
  const docId = `mascot-doc-${uid}`;

  return (
    <div className="relative inline-flex flex-col items-center select-none">
      {/* Glossy White Comic Speech Bubble */}
      {showBubble && (
        <motion.div
          animate={
            hovered
              ? { y: -4, scale: 1.06 }
              : { y: [0, -3, 0], scale: [1, 1.02, 1] }
          }
          transition={
            hovered
              ? { type: 'spring', stiffness: 420, damping: 20 }
              : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative mb-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111318] bg-gradient-to-b from-white to-[#f3f6ff] px-2.5 py-1 text-[11px] font-bold tracking-tight text-[#111318] shadow-[inset_0_1.5px_0_#fff,0_6px_14px_-4px_rgba(17,19,24,0.22),0_2px_0_0_#111318]"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={bubbleLabel}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16 }}
              className="inline-block"
            >
              {bubbleLabel}
            </motion.span>
          </AnimatePresence>
          {/* Speech bubble tail */}
          <span
            aria-hidden="true"
            className="absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b-[1.5px] border-r-[1.5px] border-[#111318] bg-[#f3f6ff]"
          />
        </motion.div>
      )}

      {/* Animated Glossy Mascot SVG */}
      <motion.div
        animate={
          hovered
            ? { y: -5, rotate: [-5, 7, -3], scale: 1.08 }
            : { y: [0, -4.5, 0], rotate: [0, -1.5, 1.5, 0] }
        }
        transition={
          hovered
            ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
        }
        className={`${dims} drop-shadow-[0_10px_14px_rgba(37,99,235,0.34)]`}
      >
        <svg
          viewBox="0 0 88 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={cobaltId} x1="18" y1="12" x2="68" y2="76" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6EA0FF" />
              <stop offset="50%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#17389C" />
            </linearGradient>
            <linearGradient id={tangerineId} x1="8" y1="24" x2="78" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFA070" />
              <stop offset="55%" stopColor="#FF6B2C" />
              <stop offset="100%" stopColor="#DF4A0D" />
            </linearGradient>
            <linearGradient id={visorId} x1="22" y1="26" x2="62" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E2436" />
              <stop offset="100%" stopColor="#0E111A" />
            </linearGradient>
            <linearGradient id={docId} x1="56" y1="44" x2="80" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D9F99D" />
            </linearGradient>
          </defs>

          {/* Star-plane wing tips (glossy tangerine) */}
          <path
            d="M 18 46 L 4 54 L 18 60 Z"
            fill={`url(#${tangerineId})`}
            stroke="#111318"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 68 44 L 82 37 L 70 54 Z"
            fill={`url(#${tangerineId})`}
            stroke="#111318"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Top glossy star antenna */}
          <path d="M 43 18 L 43 11" stroke="#111318" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M 43 4 L 45.4 8.6 L 50.2 9.4 L 46.6 12.6 L 47.5 17.2 L 43 14.8 L 38.5 17.2 L 39.4 12.6 L 35.8 9.4 L 40.6 8.6 Z"
            fill={`url(#${tangerineId})`}
            stroke="#111318"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Main Glossy Cobalt 3D Pod Body */}
          <rect
            x="16"
            y="18"
            width="54"
            height="54"
            rx="22"
            fill={`url(#${cobaltId})`}
            stroke="#111318"
            strokeWidth="2.4"
          />

          {/* Specular Top Glass Shine on Head */}
          <ellipse cx="38" cy="25" rx="15" ry="5" fill="#FFFFFF" fillOpacity="0.45" />

          {/* Dark Glossy Face Visor */}
          <rect
            x="23"
            y="29"
            width="40"
            height="26"
            rx="12"
            fill={`url(#${visorId})`}
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1.4"
          />

          {/* Expressive Eyes: Happy arcs on hover, blink line on blink, glossy cyan-white dots normally */}
          {hovered ? (
            <>
              <path
                d="M 30 42 Q 34.5 36.5 39 42"
                stroke="#A3E635"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M 47 42 Q 51.5 36.5 56 42"
                stroke="#A3E635"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          ) : isBlinking ? (
            <>
              <line x1="31" y1="41" x2="38" y2="41" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="48" y1="41" x2="55" y2="41" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="34.5" cy="40.5" r="3.6" fill="#FFFFFF" />
              <circle cx="35.7" cy="39.3" r="1.2" fill="#93C5FD" />
              <circle cx="51.5" cy="40.5" r="3.6" fill="#FFFFFF" />
              <circle cx="52.7" cy="39.3" r="1.2" fill="#93C5FD" />
            </>
          )}

          {/* Rosy Tangerine Cheeks + Friendly Smile */}
          <circle cx="28.5" cy="46.5" r="2.2" fill="#FF6B2C" fillOpacity="0.8" />
          <circle cx="57.5" cy="46.5" r="2.2" fill="#FF6B2C" fillOpacity="0.8" />
          <path
            d={hovered ? 'M 38.5 46 Q 43 52 47.5 46' : 'M 39.5 46.5 Q 43 50.2 46.5 46.5'}
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Tiny Glowing Document Badge held on right side */}
          <g transform="rotate(8 68 58)">
            <rect
              x="56"
              y="46"
              width="22"
              height="26"
              rx="6"
              fill={`url(#${docId})`}
              stroke="#111318"
              strokeWidth="2.1"
            />
            <line x1="61" y1="54" x2="73" y2="54" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="61" y1="59.5" x2="73" y2="59.5" stroke="#111318" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
            <line x1="61" y1="65" x2="68.5" y2="65" stroke="#FF6B2C" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
};

interface FloatingResumeDockProps {
  onOpenResume: () => void;
}

/**
 * Floating Bottom-Right Frosted-Glass Resume Dock with perched animated mascot
 * and a clean minimize/expand toggle so mobile readers can tuck it out of the way.
 */
export const FloatingResumeDock: React.FC<FloatingResumeDockProps> = ({ onOpenResume }) => {
  const [hovered, setHovered] = useState(false);
  const [minimized, setMinimized] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-5 sm:right-5 print:hidden">
      <AnimatePresence mode="wait">
        {minimized ? (
          <motion.button
            key="minimized"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            onClick={() => setMinimized(false)}
            aria-label="Expand Resume mascot dock"
            title="Show Resume Buddy"
            className="glossy-cobalt-btn flex h-12 w-12 items-center justify-center rounded-full text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <FileText className="h-5 w-5" />
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-end"
          >
            {/* Subtle Collapse Button */}
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Minimize Resume dock"
              title="Minimize"
              className="absolute -right-1 -top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-[#111318]/20 bg-white/95 text-[#111318]/65 shadow-sm transition-colors hover:bg-white hover:text-[#111318] cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-3xl"
            >
              {/* Perched Mascot */}
              <div className="-mb-3.5 relative z-10">
                <ResumeMascot hovered={hovered} size="sm" showBubble />
              </div>

              {/* Frosted-Glass Pill + Glossy Resume Button */}
              <div className="glossy-glass rounded-full p-1.5">
                <span className="glossy-cobalt-btn flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white whitespace-nowrap sm:text-sm">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
