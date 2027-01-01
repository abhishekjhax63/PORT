import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HERO_WORDS } from '../data/portfolioData';

const CYCLE_MS = 4000;

export const RollingHeroWord: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentWord = HERO_WORDS[index];
  const letters = currentWord.split('');

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      className="relative w-full flex flex-col items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setHoveredIdx(null);
        setSpot((prev) => ({ ...prev, active: false }));
      }}
    >
      {/* Crisp Split-Flap Letter-Roll Display Word with magnetic spotlight sheen */}
      <div
        ref={stageRef}
        onPointerMove={handleMove}
        className="group relative flex items-center justify-center w-full py-1 cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setIndex((prev) => (prev + 1) % HERO_WORDS.length)}
        title="Hover any letter or click to roll"
      >
        {spot.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 inset-y-0 rounded-full blur-2xl transition-opacity duration-200"
            style={{
              background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(11,11,12,0.08), transparent 52%)`,
            }}
          />
        )}

        <AnimatePresence mode="wait">
          <motion.h1
            key={currentWord}
            className="relative z-10 font-display font-extrabold tracking-[-0.045em] text-[#0B0B0C] leading-[0.94] flex items-center justify-center whitespace-nowrap"
            style={{
              fontSize:
                currentWord.length >= 10
                  ? 'clamp(2.2rem, 8.4vw, 6.7rem)'
                  : 'clamp(2.7rem, 10vw, 8rem)',
            }}
          >
            {letters.map((char, i) => {
              const isFlipped = hoveredIdx === i;
              const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - i) === 1;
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
                    className="inline-block name-sheen-light transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transform: isFlipped
                        ? 'translateY(-102%)'
                        : isNeighbor
                        ? 'translateY(-6%)'
                        : 'translateY(0%)',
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

      {/* Tactile 3D word switcher tabs */}
      <div className="mt-1.5 flex items-center justify-center gap-2 text-[11px] font-mono tracking-wider">
        {HERO_WORDS.map((word, i) => {
          const active = i === index;
          return (
            <button
              key={word}
              type="button"
              onClick={() => setIndex(i)}
              className={`px-2.5 py-1 rounded-md cursor-pointer whitespace-nowrap shrink-0 transition-all ${
                active
                  ? 'btn-3d-dark text-[10.5px] font-semibold'
                  : 'text-zinc-500 hover:text-[#0B0B0C] hover:bg-black/[0.04]'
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
