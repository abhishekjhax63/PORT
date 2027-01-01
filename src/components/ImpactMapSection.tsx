import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { COMMUNITY_PINS, type CommunityPin } from '../data/portfolioData';
import { TiltCard3D } from './TiltCard3D';
import { MaskedLineReveal, ParallaxDepthFrame } from './ScrollReveal';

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

// Subtle drifting "space / signal" ambient glints inside the map canvas
const STAR_GLINTS = [
  { x: 96, y: 84, r: 1.4, delay: '0s', dur: '4.1s' },
  { x: 356, y: 74, r: 1.8, delay: '0.9s', dur: '3.8s' },
  { x: 432, y: 312, r: 1.3, delay: '1.6s', dur: '4.6s' },
  { x: 618, y: 88, r: 1.6, delay: '0.4s', dur: '3.9s' },
  { x: 758, y: 92, r: 1.2, delay: '2.2s', dur: '4.4s' },
  { x: 892, y: 126, r: 1.7, delay: '1.1s', dur: '4.0s' },
  { x: 142, y: 368, r: 1.5, delay: '1.9s', dur: '4.8s' },
  { x: 416, y: 196, r: 1.2, delay: '2.8s', dur: '3.6s' },
  { x: 612, y: 378, r: 1.5, delay: '0.7s', dur: '4.3s' },
  { x: 782, y: 302, r: 1.3, delay: '2.5s', dur: '3.7s' },
  { x: 912, y: 264, r: 1.4, delay: '1.3s', dur: '4.5s' },
  { x: 256, y: 102, r: 1.1, delay: '3.1s', dur: '4.1s' },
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
  const [isHovering, setIsHovering] = useState(false);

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

  // Gentle auto-cycle across signal routes (pauses on hover so visitors can read comfortably)
  useEffect(() => {
    if (isHovering) return;
    const timer = window.setInterval(() => {
      setActivePin((prev) => {
        const idx = COMMUNITY_PINS.findIndex((p) => p.id === prev.id);
        return COMMUNITY_PINS[(idx + 1) % COMMUNITY_PINS.length];
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isHovering]);

  const routePaths = useMemo(
    () =>
      COMMUNITY_PINS.slice(1).map((pin, idx) => {
        const midX = (patnaHub.x + pin.x) / 2;
        const midY =
          Math.min(patnaHub.y, pin.y) - (Math.abs(patnaHub.x - pin.x) > 200 ? 95 : 42);
        return {
          pin,
          id: `route-arc-${pin.id}`,
          d: `M ${patnaHub.x} ${patnaHub.y} Q ${midX} ${midY} ${pin.x} ${pin.y}`,
          duration: `${(2.8 + idx * 0.45).toFixed(2)}s`,
          delay: `${(idx * 0.55).toFixed(2)}s`,
          tailDelay: `${(idx * 0.55 + 0.14).toFixed(2)}s`,
        };
      }),
    [patnaHub]
  );

  return (
    <section
      id="impact"
      className="relative py-12 md:py-16 border-t border-black/8 bg-[#FAFAFA] overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p className="text-xs font-medium tracking-wide text-zinc-500 mb-1.5">
            Community &amp; Reach
          </p>
          <MaskedLineReveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0C] leading-[1.08] text-balance">
              Trusted across campuses &amp; communities.
            </h2>
          </MaskedLineReveal>
          <p className="mt-2.5 text-sm text-zinc-500">
            Anchored at Amity University Patna, with live signal beams radiating across builders and audiences nationwide.
          </p>
        </div>

        {/* Interactive Dotted Map Stage with Continuous Light-Streak Signal Animation */}
        <ParallaxDepthFrame offsetY={14} scaleRange={[0.98, 1]}>
          <div className="relative rounded-3xl border border-black/10 bg-white p-3 sm:p-5 overflow-hidden shadow-xs">
            {/* Soft atmospheric orbital radial depth inside map */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 right-[18%] w-[360px] h-[360px] rounded-full bg-zinc-200/35 blur-3xl ambient-aura"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-[12%] w-[320px] h-[320px] rounded-full bg-zinc-100/90 blur-3xl ambient-aura-slow"
            />

            <div className="relative w-full aspect-[1000/460] min-h-[240px]">
              <svg
                viewBox="0 0 1000 460"
                className="w-full h-full block"
                role="img"
                aria-label="Interactive community reach map with animated signal arcs radiating from Patna, Bihar"
              >
                <defs>
                  {/* Soft glow filter for travelling comet light pulses */}
                  <filter id="signalGlow" x="-100%" y="-100%" width="300%" height="300%">
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Subtle horizontal space gradient for active light streak */}
                  <linearGradient id="activeRouteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B0B0C" stopOpacity="0.35" />
                    <stop offset="50%" stopColor="#0B0B0C" stopOpacity="1" />
                    <stop offset="100%" stopColor="#52525B" stopOpacity="0.7" />
                  </linearGradient>
                </defs>

                {/* Delicate orbital signal latitude/longitude hairlines */}
                <g aria-hidden="true" opacity="0.35">
                  <ellipse
                    cx={patnaHub.x}
                    cy={patnaHub.y}
                    rx="140"
                    ry="70"
                    fill="none"
                    stroke="rgba(11,11,12,0.08)"
                    strokeWidth="0.9"
                    strokeDasharray="3 7"
                  />
                  <ellipse
                    cx={patnaHub.x}
                    cy={patnaHub.y}
                    rx="280"
                    ry="135"
                    fill="none"
                    stroke="rgba(11,11,12,0.06)"
                    strokeWidth="0.9"
                    strokeDasharray="2 9"
                  />
                </g>

                {/* Subtle twinkling space / signal star glints */}
                <g aria-hidden="true">
                  {STAR_GLINTS.map((s, idx) => (
                    <circle
                      key={idx}
                      cx={s.x}
                      cy={s.y}
                      r={s.r}
                      fill="#0B0B0C"
                      className="animate-star-twinkle"
                      style={{ animationDelay: s.delay, animationDuration: s.dur }}
                    />
                  ))}
                </g>

                {/* Dotted World Grid */}
                <g>
                  {dots.map((pt, i) => (
                    <circle
                      key={i}
                      cx={pt.x}
                      cy={pt.y}
                      r="2.2"
                      fill="rgba(11, 11, 12, 0.14)"
                    />
                  ))}
                </g>

                {/* Continuous Animated Connection Arcs + Moving Light-Streak Pulses */}
                <g>
                  {routePaths.map(({ pin, id, d, duration, delay, tailDelay }) => {
                    const isActive = pin.id === activePin.id;
                    return (
                      <g key={pin.id}>
                        {/* Base hairline guide arc */}
                        <path
                          id={id}
                          d={d}
                          fill="none"
                          stroke={isActive ? 'rgba(11,11,12,0.22)' : 'rgba(11,11,12,0.11)'}
                          strokeWidth={isActive ? 2.2 : 1.15}
                        />

                        {/* Continuous moving dash light-streak along EVERY path */}
                        <path
                          d={d}
                          fill="none"
                          stroke={isActive ? pin.accent : '#0B0B0C'}
                          strokeOpacity={isActive ? 0.92 : 0.34}
                          strokeWidth={isActive ? 2.4 : 1.35}
                          strokeLinecap="round"
                          strokeDasharray={isActive ? '12 12' : '7 17'}
                          className={isActive ? 'animate-arc-dash' : 'animate-arc-dash-slow'}
                        />

                        {/* Travelling glowing light pulse orb + softer trailing echo */}
                        <circle
                          r={isActive ? 4.4 : 2.9}
                          fill={isActive ? pin.accent : '#0B0B0C'}
                          filter="url(#signalGlow)"
                        >
                          <animateMotion
                            dur={duration}
                            begin={delay}
                            repeatCount="indefinite"
                            rotate="auto"
                          >
                            <mpath href={`#${id}`} />
                          </animateMotion>
                        </circle>
                        <circle
                          r={isActive ? 2.2 : 1.5}
                          fill={isActive ? pin.accent : '#52525B'}
                          opacity="0.55"
                        >
                          <animateMotion
                            dur={duration}
                            begin={tailDelay}
                            repeatCount="indefinite"
                          >
                            <mpath href={`#${id}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    );
                  })}
                </g>

                {/* Expanding Radar Signal Rings on Patna Hub & Selected Active Node */}
                <g aria-hidden="true">
                  <circle
                    cx={patnaHub.x}
                    cy={patnaHub.y}
                    r="11"
                    fill="none"
                    stroke={patnaHub.accent}
                    strokeWidth="1.5"
                    className="animate-radar-ring"
                  />
                  <circle
                    cx={patnaHub.x}
                    cy={patnaHub.y}
                    r="11"
                    fill="none"
                    stroke="#0B0B0C"
                    strokeWidth="1"
                    className="animate-radar-ring-delayed"
                  />
                  {activePin.id !== patnaHub.id && (
                    <circle
                      cx={activePin.x}
                      cy={activePin.y}
                      r="11"
                      fill="none"
                      stroke={activePin.accent}
                      strokeWidth="1.6"
                      className="animate-radar-ring"
                    />
                  )}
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
                          fillOpacity="0.18"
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

              {/* Floating Framed Impact Card (Desktop) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePin.id}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden lg:block absolute left-5 bottom-5 w-[310px] animate-smooth-float"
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
        </ParallaxDepthFrame>

        {/* Interactive Tactile 3D Proof Cards Grid (Mobile + Desktop quick selection) */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {COMMUNITY_PINS.map((pin, idx) => {
            const isActive = pin.id === activePin.id;
            return (
              <motion.button
                key={pin.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setActivePin(pin)}
                className={`text-left rounded-xl p-3.5 cursor-pointer flex flex-col justify-between gap-1.5 ${
                  isActive
                    ? 'btn-3d-dark'
                    : 'tile-3d-press bg-white text-[#0B0B0C] border border-black/12 hover:border-black/28'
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
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
