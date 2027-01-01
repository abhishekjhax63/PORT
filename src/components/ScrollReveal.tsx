import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface MaskedLineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Slides headings and key callouts cleanly up from a clipped baseline as they enter viewport.
 */
export const MaskedLineReveal: React.FC<MaskedLineRevealProps> = ({
  children,
  className = '',
  delay = 0,
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.62,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ParallaxDepthFrameProps {
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
  scaleRange?: [number, number];
}

/**
 * Scroll-linked vertical parallax glide & subtle depth scale (compositor-only transforms).
 */
export const ParallaxDepthFrame: React.FC<ParallaxDepthFrameProps> = ({
  children,
  className = '',
  offsetY = 26,
  scaleRange = [0.97, 1],
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offsetY, -offsetY]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [scaleRange[0], scaleRange[1], 1]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};
