import React, { useRef, useState } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Lightweight GPU-composited 3D perspective tilt wrapper with optional subtle cursor glare.
 * Automatically flattens when prefers-reduced-motion is enabled.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTilt = 5,
  glare = true,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rY = (px - 0.5) * (maxTilt * 2);
    const rX = (0.5 - py) * (maxTilt * 2);
    setTransform(`perspective(1100px) rotateX(${rX.toFixed(2)}deg) rotateY(${rY.toFixed(2)}deg) translateZ(4px)`);
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.14 });
    }
  };

  const handleLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative will-change-transform ${className}`}
      style={{
        transform,
        transformStyle: 'preserve-3d',
        transition: glarePos.opacity > 0 ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.65), transparent 55%)`,
          }}
        />
      )}
    </div>
  );
};
