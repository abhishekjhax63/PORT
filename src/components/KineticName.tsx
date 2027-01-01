import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface KineticNameProps {
  text: string;
  variant?: 'nav' | 'cta' | 'footer' | 'inline';
  className?: string;
}

/**
 * Cohesive signature typography treatment wherever "Abhishek" / "Abhishek Kumar" appears:
 * - Rock-solid visible base ink (never disappears on Safari/Chrome GPUs)
 * - Staggered masked letter-roll entrance on load / viewport entry (amount: 'some')
 * - Per-letter kinetic vertical flip on hover with subtle neighbor lift
 * - Cursor-tracking magnetic spotlight glow
 * - Clean hairline shimmer underline accent on nav & cta variants
 */
export const KineticName: React.FC<KineticNameProps> = ({
  text,
  variant = 'inline',
  className = '',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  const isDark = variant === 'footer';
  const chars = text.split('');

  const handleMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setHoveredIdx(null);
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <span
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`group relative inline-flex items-center select-none ${className}`}
    >
      {/* Subtle cursor-tracking magnetic spotlight glow behind characters */}
      {spot.active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-3 -inset-y-2 rounded-full transition-opacity duration-200"
          style={{
            background: isDark
              ? `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.22), transparent 55%)`
              : `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(11,11,12,0.09), transparent 58%)`,
            filter: 'blur(10px)',
          }}
        />
      )}

      <span className="relative z-10 inline-flex items-center whitespace-nowrap">
        {chars.map((char, i) => {
          const isSpace = char === ' ';
          const isHovered = hoveredIdx === i;
          const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - i) === 1;

          return (
            <motion.span
              key={`${text}-${i}`}
              onMouseEnter={() => !isSpace && setHoveredIdx(i)}
              className="relative inline-flex overflow-hidden py-[0.04em]"
              initial={{ y: '85%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.42,
                delay: i * 0.018,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {isSpace ? (
                <span className="inline-block w-[0.26em]">&nbsp;</span>
              ) : (
                <>
                  <span
                    className={`inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                      isDark ? 'text-white' : 'text-[#0B0B0C]'
                    }`}
                    style={{
                      transform: isHovered
                        ? 'translateY(-104%)'
                        : isNeighbor
                        ? 'translateY(-8%)'
                        : 'translateY(0%)',
                    }}
                  >
                    {char}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-[0.04em] inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                      isDark ? 'text-zinc-300' : 'text-zinc-500'
                    }`}
                    style={{
                      transform: isHovered ? 'translateY(0%)' : 'translateY(108%)',
                    }}
                  >
                    {char}
                  </span>
                </>
              )}
            </motion.span>
          );
        })}
      </span>

      {/* Hairline shimmer underline on nav & cta variants */}
      {(variant === 'nav' || variant === 'cta') && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 -bottom-0.5 h-[1.5px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isDark ? 'bg-white/70' : 'bg-[#0B0B0C]'
          }`}
        />
      )}
    </span>
  );
};
