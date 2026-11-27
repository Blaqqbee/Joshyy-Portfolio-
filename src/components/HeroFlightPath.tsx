import React, { useEffect, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue } from 'motion/react';

interface Milestone {
  id: number;
  index: string;
  label: string;
  t: number;
  caption: string;
  accent: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 0,
    index: '01',
    label: 'Strategy',
    t: 0.08,
    caption: 'Sharp positioning, narrative angles, and conversion hooks engineered before a single frame is rendered.',
    accent: '#2563EB',
  },
  {
    id: 1,
    index: '02',
    label: 'Ghostwriting',
    t: 0.36,
    caption: '100% human-written X threads, product launch scripts, and founder narratives that sound unmistakably yours.',
    accent: '#84CC16',
  },
  {
    id: 2,
    index: '03',
    label: 'Motion Graphics',
    t: 0.66,
    caption: 'High-retention 2D & 3D commercial motion and crisp UI showcases built to stop the scroll in 3 seconds.',
    accent: '#FF6B2C',
  },
  {
    id: 3,
    index: '04',
    label: 'AI Explainers',
    t: 0.92,
    caption: 'Fast-turnaround AI-assisted product ads and launch films that make complex Web3 & fintech simple.',
    accent: '#2563EB',
  },
];

// Two-segment smooth cubic Bezier flight curve inside viewBox 0 0 1000 150
// Segment 1 (t in [0, 0.5]): P0(40, 108) C1(170, 26) C2(340, 146) P3(500, 76)
// Segment 2 (t in [0.5, 1]): P0(500, 76) C1(660, 6)  C2(815, 132) P3(960, 48)
function sampleFlightCurve(t: number): { x: number; y: number; angleDeg: number } {
  const clamped = Math.max(0, Math.min(1, t));

  const evalCubic = (
    u: number,
    p0: [number, number],
    p1: [number, number],
    p2: [number, number],
    p3: [number, number]
  ) => {
    const mu = 1 - u;
    const x =
      mu * mu * mu * p0[0] +
      3 * mu * mu * u * p1[0] +
      3 * mu * u * u * p2[0] +
      u * u * u * p3[0];
    const y =
      mu * mu * mu * p0[1] +
      3 * mu * mu * u * p1[1] +
      3 * mu * u * u * p2[1] +
      u * u * u * p3[1];

    const dx =
      3 * mu * mu * (p1[0] - p0[0]) +
      6 * mu * u * (p2[0] - p1[0]) +
      3 * u * u * (p3[0] - p2[0]);
    const dy =
      3 * mu * mu * (p1[1] - p0[1]) +
      6 * mu * u * (p2[1] - p1[1]) +
      3 * u * u * (p3[1] - p2[1]);

    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x, y, angleDeg };
  };

  if (clamped <= 0.5) {
    return evalCubic(clamped * 2, [40, 108], [170, 26], [340, 146], [500, 76]);
  }
  return evalCubic((clamped - 0.5) * 2, [500, 76], [660, 6], [815, 132], [960, 48]);
}

const FLIGHT_PATH_D = 'M 40 108 C 170 26, 340 146, 500 76 C 660 6, 815 132, 960 48';

export const HeroFlightPath: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const progress = useMotionValue(MILESTONES[0].t);
  const [planePos, setPlanePos] = useState(() => sampleFlightCurve(MILESTONES[0].t));

  useEffect(() => {
    const unsubscribe = progress.on('change', (latest) => {
      setPlanePos(sampleFlightCurve(latest));
    });
    return unsubscribe;
  }, [progress]);

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    animate(progress, MILESTONES[idx].t, {
      type: 'spring',
      stiffness: 95,
      damping: 18,
      mass: 0.9,
    });
  };

  const activeMilestone = MILESTONES[activeIndex];

  return (
    <div className="mt-10 sm:mt-14">
      <div className="glossy-glass relative overflow-hidden rounded-[28px] px-4 py-5 sm:px-7 sm:py-6">
        {/* Subtle radial highlight behind path */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 h-32 w-2/3 -translate-x-1/2 rounded-full bg-[#2563EB]/10 blur-3xl"
        />

        {/* Desktop / Tablet SVG Curved Flight Track */}
        <div className="relative mx-auto w-full">
          <svg
            viewBox="0 0 1000 150"
            className="h-28 w-full overflow-visible sm:h-36 md:h-40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Interactive creative workflow flight path"
          >
            <defs>
              <linearGradient id="flight-track-grad" x1="40" y1="76" x2="960" y2="76" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2563EB" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#111318" stopOpacity="0.32" />
                <stop offset="1" stopColor="#FF6B2C" stopOpacity="0.55" />
              </linearGradient>

              <linearGradient id="plane-body-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#DBEAFE" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>

              <linearGradient id="plane-body-bottom" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1E3A8A" />
              </linearGradient>

              <filter id="plane-shadow" x="-40%" y="-40%" width="180%" height="180%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1D4ED8" floodOpacity="0.32" />
              </filter>
            </defs>

            {/* Soft path glow */}
            <path
              d={FLIGHT_PATH_D}
              stroke="rgba(37, 99, 235, 0.12)"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Crisp curved dashed flight track */}
            <path
              d={FLIGHT_PATH_D}
              stroke="url(#flight-track-grad)"
              strokeWidth="2.2"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />

            {/* Clickable milestone nodes positioned accurately on curve */}
            {MILESTONES.map((node, idx) => {
              const pt = sampleFlightCurve(node.t);
              const isActive = idx === activeIndex;
              return (
                <g
                  key={node.index}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  onClick={() => handleSelect(idx)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${node.index} ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(idx);
                    }
                  }}
                >
                  {/* Soft halo when active */}
                  {isActive && (
                    <circle r="19" fill={node.accent} fillOpacity="0.16" />
                  )}
                  <circle
                    r={isActive ? '10.5' : '8.5'}
                    fill={isActive ? node.accent : '#FFFFFF'}
                    stroke="#111318"
                    strokeWidth="1.75"
                  />
                  {/* Specular shine dot */}
                  <circle
                    cx="-2.5"
                    cy="-2.8"
                    r="2.4"
                    fill="#FFFFFF"
                    fillOpacity={isActive ? '0.85' : '0.9'}
                  />
                </g>
              );
            })}

            {/* Glossy 3D Sleek Paper Plane / Jet gliding along the path */}
            <g
              transform={`translate(${planePos.x}, ${planePos.y - 16}) rotate(${planePos.angleDeg})`}
              filter="url(#plane-shadow)"
              className="pointer-events-none"
            >
              {/* Contrail accent */}
              <path
                d="M -38 0 L -22 0"
                stroke="#2563EB"
                strokeOpacity="0.4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="3 4"
              />
              {/* Top wing — glass white to electric cobalt */}
              <path
                d="M -22 -14 L 28 0 L -14 2 Z"
                fill="url(#plane-body-top)"
                stroke="#111318"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Bottom wing — deep cobalt facet */}
              <path
                d="M -14 2 L 28 0 L -20 13 L -10 4 Z"
                fill="url(#plane-body-bottom)"
                stroke="#111318"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {/* Center glossy crease highlight */}
              <path
                d="M -16 -9 L 22 -0.5 L -12 0.5 Z"
                fill="#FFFFFF"
                fillOpacity="0.58"
              />
            </g>
          </svg>
        </div>

        {/* Clickable Glossy Milestone Controls Row (accessible & touch-friendly on all viewports) */}
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {MILESTONES.map((node, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={node.index}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`group flex items-center justify-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'glossy-cobalt-btn text-white'
                    : 'glossy-frosted-btn text-[#111318]/80 hover:text-[#111318]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-white/85' : 'text-[#2563EB]'
                  }`}
                >
                  {node.index}
                </span>
                <span>{node.label}</span>
              </button>
            );
          })}
        </div>

        {/* Crisp 1-line glossy caption explaining what the active discipline delivers */}
        <div className="mt-4 flex min-h-[44px] items-center justify-center rounded-2xl border border-[#111318]/10 bg-white/75 px-4 py-2.5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
          <AnimatePresence mode="wait">
            <motion.p
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium text-[#111318]/85 sm:text-sm"
            >
              <span className="mr-2 font-mono text-[11px] font-semibold text-[#2563EB]">
                {activeMilestone.index} {activeMilestone.label}
              </span>
              <span className="text-[#111318]/30 mr-2">—</span>
              {activeMilestone.caption}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
