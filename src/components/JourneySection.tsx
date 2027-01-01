import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JOURNEY_MILESTONES, PROFILE } from '../data/portfolioData';
import { JourneyBrandMark } from './BrandLogo';
import { TiltCard3D } from './TiltCard3D';
import { MaskedLineReveal, ParallaxDepthFrame } from './ScrollReveal';

export const JourneySection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(JOURNEY_MILESTONES[0].id);
  const activeIdx = JOURNEY_MILESTONES.findIndex((m) => m.id === activeId);
  const activeMilestone = JOURNEY_MILESTONES[activeIdx] ?? JOURNEY_MILESTONES[0];

  return (
    <section
      id="journey"
      className="relative py-8 md:py-10 border-t border-black/8 bg-[#FAFAFA] overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Heading tightly coupled above the diagram */}
        <div className="text-center max-w-2xl mx-auto mb-4 md:mb-5">
          <p className="text-xs font-medium tracking-wide text-zinc-500 mb-1">
            My Journey
          </p>
          <MaskedLineReveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0C] leading-[1.06] text-balance">
              Where I&apos;ve built, and what I shipped.
            </h2>
          </MaskedLineReveal>
        </div>

        {/* 3-Column Connected Editorial Diagram */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-4 items-center">
          {/* Connecting SVG Bezier Curves (Desktop) */}
          <svg
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {JOURNEY_MILESTONES.map((m, idx) => {
              const yStart = 58 + idx * 78;
              const isActive = m.id === activeId;
              return (
                <path
                  key={m.id}
                  d={`M 420 ${yStart} C 500 ${yStart}, 510 210, 560 210`}
                  fill="none"
                  stroke={isActive ? '#0B0B0C' : 'rgba(11,11,12,0.12)'}
                  strokeWidth={isActive ? 1.8 : 1}
                  className="transition-all duration-300"
                />
              );
            })}
            <path
              d="M 690 210 C 760 210, 770 210, 845 210"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>

          {/* Left Column: Interactive Timeline Roles */}
          <div className="relative z-10 lg:col-span-4 divide-y divide-black/8 border-t border-b border-black/8 bg-[#FAFAFA]/90">
            {JOURNEY_MILESTONES.map((milestone) => {
              const isActive = milestone.id === activeId;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setActiveId(milestone.id)}
                  onMouseEnter={() => setActiveId(milestone.id)}
                  className={`w-full text-left py-2.5 px-3 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isActive ? 'bg-white' : 'hover:bg-white/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`font-display font-bold text-sm sm:text-base tracking-tight ${
                        isActive ? 'text-[#0B0B0C]' : 'text-zinc-600'
                      }`}
                    >
                      {milestone.title}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5 truncate">
                      {milestone.org} · {milestone.location}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-mono shrink-0 tabular-nums ${
                      isActive ? 'text-[#0B0B0C] font-semibold' : 'text-zinc-400'
                    }`}
                  >
                    {milestone.metricHighlight}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center Column: Abhishek Editorial Portrait with Subtle Scroll Parallax */}
          <div className="relative z-10 lg:col-span-4 flex flex-col items-center justify-center py-1">
            <ParallaxDepthFrame offsetY={8} scaleRange={[0.97, 1]}>
              <div className="relative p-2 rounded-full border border-black/10 bg-white shadow-sm">
                <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full overflow-hidden bg-zinc-100">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Abhishek Kumar at Amity University Patna"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </ParallaxDepthFrame>
            <p className="mt-2 text-xs font-medium text-zinc-500 text-center">
              {activeMilestone.period}
            </p>
          </div>

          {/* Right Column: Prominent Real Amity University Logo & Dynamic Brand Mark */}
          <div className="relative z-10 lg:col-span-4 flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard3D maxTilt={6} glare={true} className="rounded-2xl p-2">
                  <JourneyBrandMark type={activeMilestone.brandType} />
                </TiltCard3D>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Active Milestone Expanded Details Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="mt-4"
          >
            <TiltCard3D maxTilt={2.5} glare={true} className="rounded-2xl">
            <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-mono text-zinc-500 mb-1.5">
                  {activeMilestone.badgeLabel} · {activeMilestone.period}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B0B0C]">
                  {activeMilestone.org}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                  {activeMilestone.summary}
                </p>
              </div>
              <div className="lg:col-span-7">
                <ul className="divide-y divide-black/6 border-t border-black/6">
                  {activeMilestone.details.map((line) => (
                    <li
                      key={line}
                      className="py-3 text-sm text-zinc-800 leading-relaxed flex items-start gap-3"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0B0B0C] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </div>
            </TiltCard3D>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
