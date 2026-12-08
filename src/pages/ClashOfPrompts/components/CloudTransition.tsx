import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

import cloudsAsset from '../assets/clouds-hq.webp';
import { useIsMobile } from '../hooks/use-mobile';

/**
 * Soft cloud/fog band that sits between two scenes and blends them together.
 * It overlaps both neighbours (negative margins) so no hard image seam is
 * visible, and the cloud sheets drift horizontally as the user scrolls.
 *
 * The band clips its sheets with overflow-hidden, so the
 * `cloud-transition-band` mask fades its top and bottom edges out; otherwise
 * that clip edge reads as a hard partition line where the scenes meet.
 */
export function CloudTransition({
  flip = false,
  seamless = false,
}: {
  flip?: boolean;
  seamless?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const factor = reduced ? 0 : isMobile ? 0.5 : 1;
  const xBack = useTransform(scrollYProgress, [0, 1], [-60 * factor, 60 * factor]);
  const xFront = useTransform(scrollYProgress, [0, 1], [80 * factor, -80 * factor]);
  const y = useTransform(scrollYProgress, [0, 1], [30 * factor, -30 * factor]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    isMobile ? [0.35, 0.75, 0.75, 0.35] : [0.4, 0.95, 0.95, 0.4],
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className={
        seamless
          ? 'scene-cloud-transition pointer-events-none relative z-20 w-full overflow-hidden'
          : 'cloud-transition-band pointer-events-none relative z-20 -my-[14svh] h-[28svh] w-full overflow-hidden md:-my-[18svh] md:h-[36svh]'
      }
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      {/* Atmospheric gradient that dissolves both scene edges into haze */}
      {!seamless && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, oklch(0.28 0.05 258 / 0) 0%, oklch(0.42 0.05 250 / 0.75) 45%, oklch(0.28 0.05 258 / 0) 100%)',
          }}
        />
      )}

      <motion.img
        src={cloudsAsset}
        alt=""
        loading="lazy"
        style={{ x: xBack, y, opacity, willChange: 'transform' }}
        className="absolute inset-x-[-14%] top-1/2 w-[128%] max-w-none -translate-y-1/2 blur-[2px]"
      />
      <motion.img
        src={cloudsAsset}
        alt=""
        loading="lazy"
        style={{ x: xFront, opacity, willChange: 'transform' }}
        className="absolute inset-x-[-20%] top-1/2 w-[140%] max-w-none -translate-y-[38%] scale-110 opacity-70"
      />
    </div>
  );
}
