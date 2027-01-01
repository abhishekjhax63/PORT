import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_WORDS } from '../data/portfolioData';

const CYCLE_MS = 4000;

export const RollingHeroWord: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentWord = HERO_WORDS[index];
  const letters = currentWord.split('');

  return (
    <div
      className="relative w-full flex flex-col items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setHoveredIdx(null);
      }}
    >
      {/* Crisp Split-Flap Letter-Roll Display Word scaled for single-frame desktop hero */}
      <div
        className="relative flex items-center justify-center w-full py-1 cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setIndex((prev) => (prev + 1) % HERO_WORDS.length)}
        title="Hover any letter or click to roll"
      >
        <AnimatePresence mode="wait">
          <motion.h1
            key={currentWord}
            className="font-display font-extrabold tracking-[-0.045em] text-[#0B0B0C] leading-[0.94] flex items-center justify-center whitespace-nowrap"
            style={{
              fontSize:
                currentWord.length >= 10
                  ? 'clamp(2.2rem, 8.4vw, 6.7rem)'
                  : 'clamp(2.7rem, 10vw, 8rem)',
            }}
          >
            {letters.map((char, i) => {
              const isFlipped = hoveredIdx === i;
              return (
                <motion.span
                  key={`${currentWord}-${i}`}
                  onMouseEnter={() => setHoveredIdx(i)}
                  className="relative inline-flex items-center justify-center overflow-hidden will-change-transform py-[0.03em]"
                  initial={{ y: '85%', rotateX: -60, opacity: 0 }}
                  animate={{ y: '0%', rotateX: 0, opacity: 1 }}
                  exit={{ y: '-85%', rotateX: 60, opacity: 0 }}
                  transition={{
                    duration: 0.48,
                    delay: i * 0.028,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span
                    className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: isFlipped ? 'translateY(-102%)' : 'translateY(0%)',
                    }}
                  >
                    {char}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-zinc-400 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: isFlipped ? 'translateY(0%)' : 'translateY(102%)',
                    }}
                  >
                    {char}
                  </span>
                </motion.span>
              );
            })}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Quiet inline word switcher */}
      <div className="mt-1.5 flex items-center justify-center gap-4 text-[11px] font-mono tracking-wider">
        {HERO_WORDS.map((word, i) => {
          const active = i === index;
          return (
            <button
              key={word}
              type="button"
              onClick={() => setIndex(i)}
              className={`pb-0.5 border-b transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                active
                  ? 'border-[#0B0B0C] text-[#0B0B0C] font-semibold'
                  : 'border-transparent text-zinc-400 hover:text-zinc-700'
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>
    </div>
  );
};
