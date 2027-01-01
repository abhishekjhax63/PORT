import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { COMMUNITY_PINS, type CommunityPin } from '../data/portfolioData';
import { TiltCard3D } from './TiltCard3D';

// Clean stylized continent ellipses used to generate a crisp dotted world matrix
const WORLD_REGIONS: [number, number, number, number][] = [
  // North America
  [185, 165, 105, 68],
  [235, 225, 42, 34],
  [145, 118, 60, 28],
  // South America
  [280, 325, 46, 78],
  [308, 300, 30, 36],
  // Europe
  [505, 148, 72, 42],
  [545, 118, 42, 22],
  // Africa
  [520, 265, 68, 86],
  [485, 232, 38, 34],
  // Asia + India emphasis
  [685, 168, 138, 76],
  [795, 185, 58, 45],
  [678, 256, 36, 48], // India peninsula
  // Australia
  [845, 345, 56, 36],
];

function isInsideWorldDot(x: number, y: number): boolean {
  for (const [cx, cy, rx, ry] of WORLD_REGIONS) {
    const dx = (x - cx) / rx;
    const dy = (y - cy) / ry;
    if (dx * dx + dy * dy <= 1) return true;
  }
  return false;
}

export const ImpactMapSection: React.FC = () => {
  const [activePin, setActivePin] = useState<CommunityPin>(COMMUNITY_PINS[0]);

  const dots = useMemo(() => {
    const arr: { x: number; y: number }[] = [];
    for (let y = 70; y <= 410; y += 14) {
      for (let x = 70; x <= 930; x += 14) {
        if (isInsideWorldDot(x, y)) {
          arr.push({ x, y });
        }
      }
    }
    return arr;
  }, []);

  const patnaHub = COMMUNITY_PINS[0];

  return (
    <section
      id="impact"
      className="relative py-20 md:py-28 border-t border-black/8 bg-[#FAFAFA] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-medium tracking-wide text-zinc-500 mb-2">
            Community &amp; Reach
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0C] leading-[1.08] text-balance">
            Trusted across campuses &amp; communities.
          </h2>
          <p className="mt-3 text-sm text-zinc-500">
            Anchored at Amity University Patna, reaching students, builders, and audiences nationwide.
          </p>
        </div>

        {/* Interactive Dotted Map Stage */}
        <div className="relative rounded-3xl border border-black/8 bg-white p-4 sm:p-6 overflow-hidden shadow-xs">
          <div className="relative w-full aspect-[1000/460] min-h-[260px]">
            <svg
              viewBox="0 0 1000 460"
              className="w-full h-full block"
              role="img"
              aria-label="Interactive community reach map radiating from Patna, Bihar"
            >
              {/* Dotted World Grid */}
              <g>
                {dots.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r="2.2"
                    fill="rgba(11, 11, 12, 0.13)"
                  />
                ))}
              </g>

              {/* Animated Connection Arcs radiating from Patna Hub */}
              <g>
                {COMMUNITY_PINS.slice(1).map((pin) => {
                  const isActive = pin.id === activePin.id;
                  const midX = (patnaHub.x + pin.x) / 2;
                  const midY = Math.min(patnaHub.y, pin.y) - (Math.abs(patnaHub.x - pin.x) > 200 ? 95 : 42);
                  return (
                    <path
                      key={pin.id}
                      d={`M ${patnaHub.x} ${patnaHub.y} Q ${midX} ${midY} ${pin.x} ${pin.y}`}
                      fill="none"
                      stroke={isActive ? '#0B0B0C' : 'rgba(11, 11, 12, 0.18)'}
                      strokeWidth={isActive ? 2.2 : 1.2}
                      strokeDasharray={isActive ? '6 5' : '3 5'}
                      className={isActive ? 'animate-arc-dash' : ''}
                    />
                  );
                })}
              </g>

              {/* Interactive Pins */}
              {COMMUNITY_PINS.map((pin) => {
                const isActive = pin.id === activePin.id;
                return (
                  <g
                    key={pin.id}
                    onClick={() => setActivePin(pin)}
                    onMouseEnter={() => setActivePin(pin)}
                    className="cursor-pointer"
                  >
                    {isActive && (
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="16"
                        fill={pin.accent}
                        fillOpacity="0.16"
                      />
                    )}
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={isActive ? 7.5 : 5.5}
                      fill={isActive ? pin.accent : '#0B0B0C'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pin.x}
                      y={pin.y + 21}
                      textAnchor="middle"
                      className="text-[11px] font-medium fill-[#0B0B0C]"
                      style={{ fontSize: '10.5px', fontFamily: 'DM Sans, sans-serif' }}
                    >
                      {pin.id === 'amity-aws' ? 'Patna (Hub)' : pin.city.split(' · ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Floating Framed Review / Impact Card (Desktop) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePin.id}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="hidden lg:block absolute left-6 bottom-6 w-[315px] animate-smooth-float"
              >
                <TiltCard3D maxTilt={2.5} glare={false} className="rounded-2xl">
                <div className="rounded-2xl bg-white border border-black/12 shadow-lg overflow-hidden">
                {activePin.image && (
                  <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                    <img
                      src={activePin.image}
                      alt={activePin.label}
                      className="w-full h-auto block origin-top"
                      style={{ transform: 'translate3d(0, -12.8%, 0) scale(1.03)' }}
                    />
                  </div>
                )}
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#0B0B0C]" />
                      {activePin.city}
                    </span>
                    <span className="font-semibold text-[#0B0B0C] tabular-nums">
                      {activePin.metric}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-800 leading-relaxed font-medium">
                    &ldquo;{activePin.quote}&rdquo;
                  </p>
                  <p className="mt-2 text-[11px] text-zinc-500">{activePin.attribution}</p>
                </div>
                </div>
                </TiltCard3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Proof Cards Grid (Mobile + Desktop quick selection) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {COMMUNITY_PINS.map((pin) => {
            const isActive = pin.id === activePin.id;
            return (
              <button
                key={pin.id}
                type="button"
                onClick={() => setActivePin(pin)}
                className={`text-left rounded-xl p-4 border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                  isActive
                    ? 'bg-[#0B0B0C] text-white border-[#0B0B0C]'
                    : 'bg-white text-[#0B0B0C] border-black/10 hover:border-black/25'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-sm">{pin.label}</span>
                  <span
                    className={`text-xs font-mono font-semibold tabular-nums shrink-0 ${
                      isActive ? 'text-amber-300' : 'text-[#0B0B0C]'
                    }`}
                  >
                    {pin.metric}
                  </span>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isActive ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  {pin.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
