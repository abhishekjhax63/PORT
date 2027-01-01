import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOOLKIT_SKILLS, type SkillTool } from '../data/portfolioData';
import { TechLogoIcon } from './BrandLogo';
import { TiltCard3D } from './TiltCard3D';
import { MaskedLineReveal } from './ScrollReveal';

export const ToolkitOrbit: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillTool>(TOOLKIT_SKILLS[7]); // React default
  const [isPaused, setIsPaused] = useState(false);

  const count = TOOLKIT_SKILLS.length;

  return (
    <section
      id="toolkit"
      className="relative py-12 md:py-16 border-t border-black/8 bg-white overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-6 md:mb-8">
          <p className="text-xs font-medium tracking-wide text-zinc-500 mb-2">
            My Toolkit
          </p>
          <MaskedLineReveal>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0B0B0C] leading-[1.08] text-balance">
              My toolkit, from code to deploy.
            </h2>
          </MaskedLineReveal>
          <p className="mt-3 text-sm text-zinc-500">
            Hover or click any orbiting logo to inspect how I use it across live shipped projects.
          </p>
        </div>

        {/* Interactive Orbital Stage (Desktop + Responsive Scaled Mobile) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={`relative mx-auto w-[280px] h-[280px] sm:w-[390px] sm:h-[390px] md:w-[440px] md:h-[440px] flex items-center justify-center ${
            isPaused ? 'orbit-paused' : ''
          }`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Outer and inner crisp dashed hairline rings */}
          <div className="absolute inset-[10%] rounded-full border border-dashed border-black/15 pointer-events-none" />
          <div className="absolute inset-[27%] rounded-full border border-black/6 pointer-events-none" />

          {/* Central Dynamic Readout */}
          <div className="relative z-10 w-[138px] sm:w-[170px] text-center pointer-events-none px-2">
            <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-[#0B0B0C] leading-none tabular-nums">
              16+
            </div>
            <div className="mt-1.5 text-xs sm:text-sm font-medium text-zinc-500 leading-tight">
              skills &amp; tools
            </div>
            <div className="mt-1 text-[11px] font-mono text-zinc-400 truncate">
              {selectedSkill.name}
            </div>
          </div>

          {/* Rotating Orbit Ring */}
          <div className="orbit-ring absolute inset-0">
            {TOOLKIT_SKILLS.map((skill, idx) => {
              const angle = (idx / count) * Math.PI * 2;
              const radiusPct = 40; // % of container size from center
              const leftPct = 50 + Math.cos(angle) * radiusPct;
              const topPct = 50 + Math.sin(angle) * radiusPct;
              const isSelected = skill.id === selectedSkill.id;

              return (
                <div
                  key={skill.id}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    aria-label={`Inspect ${skill.name}`}
                    className={`orbit-item-upright w-11 h-11 sm:w-13 sm:h-13 rounded-xl bg-white flex items-center justify-center transition-transform cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-[#0B0B0C] shadow-md scale-110'
                        : 'border border-black/10 shadow-xs hover:scale-105'
                    }`}
                  >
                    <TechLogoIcon
                      src={skill.iconUrl}
                      alt={`${skill.name} logo`}
                      fallbackSymbol={skill.fallbackSymbol}
                      brandColor={skill.brandColor}
                      className="w-6 h-6 sm:w-7 sm:h-7"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Active Tool Inspector Card */}
        <div className="max-w-xl mx-auto mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <TiltCard3D maxTilt={4} glare={true} className="rounded-2xl">
              <div className="rounded-2xl border border-black/10 bg-[#FAFAFA] p-5 flex items-center gap-4 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-white border border-black/8 flex items-center justify-center shrink-0">
                <TechLogoIcon
                  src={selectedSkill.iconUrl}
                  alt={selectedSkill.name}
                  fallbackSymbol={selectedSkill.fallbackSymbol}
                  brandColor={selectedSkill.brandColor}
                  className="w-7 h-7"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0B0B0C]">
                    {selectedSkill.name}
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {selectedSkill.category} · {selectedSkill.level}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-600 mt-0.5 leading-relaxed">
                  {selectedSkill.usage}
                </p>
              </div>
              </div>
              </TiltCard3D>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Compact Tactile 3D Full Stack Legend (quick jump) */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
          {TOOLKIT_SKILLS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSkill(s)}
              className={`px-3 py-1.5 text-xs rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                selectedSkill.id === s.id
                  ? 'btn-3d-dark font-semibold'
                  : 'btn-3d-light font-medium text-zinc-700'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
