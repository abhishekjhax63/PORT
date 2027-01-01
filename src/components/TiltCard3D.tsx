import React, { useRef, useState } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * GPU-composited 3D perspective tilt wrapper with radial spotlight glare
 * and a soft diagonal specular light-sweep on hover.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTilt = 5,
  glare = true,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rY = (px - 0.5) * (maxTilt * 2);
    const rX = (0.5 - py) * (maxTilt * 2);
    setHovered(true);
    setTransform(
      `perspective(1100px) rotateX(${rX.toFixed(2)}deg) rotateY(${rY.toFixed(2)}deg) translateZ(6px)`
    );
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.22 });
    }
  };

  const handleLeave = () => {
    setHovered(false);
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
        transition: hovered
          ? 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20"
        >
          {/* Radial pointer spotlight */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.75), transparent 52%)`,
            }}
          />
          {/* Subtle diagonal glass light-sweep on hover */}
          <div
            className="absolute inset-y-0 -left-1/2 w-1/2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              background:
                'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.28) 50%, transparent 80%)',
              transform: hovered ? 'translateX(310%) skewX(-18deg)' : 'translateX(0%) skewX(-18deg)',
              opacity: hovered ? 1 : 0,
            }}
          />
        </div>
      )}
    </div>
  );
};
