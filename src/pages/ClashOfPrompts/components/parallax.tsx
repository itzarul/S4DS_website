import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'motion/react';
import { useRef, type ReactNode, type RefObject } from 'react';

import { useIsMobile } from '../hooks/use-mobile';

/**
 * Returns a 0 -> 1 scroll progress for a section, measured from the moment the
 * section enters the viewport until it fully leaves it.
 */
export function useSectionProgress(ref: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref as RefObject<HTMLElement>,
    offset: ['start end', 'end start'],
  });
  return useSpring(scrollYProgress, { stiffness: 260, damping: 40, mass: 0.4 });
}

/**
 * A single depth layer. `speed` is the total vertical travel (in px) across the
 * whole section scroll: negative = moves up faster than the page (foreground),
 * small values = background. Movement is scroll-linked, never looping.
 */
export function Layer({
  progress,
  speed,
  xSpeed = 0,
  scaleTo,
  className,
  style,
  children,
}: {
  progress: MotionValue<number>;
  speed: number;
  xSpeed?: number;
  scaleTo?: [number, number];
  className?: string;
  style?: MotionStyle;
  children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const factor = reduced ? 0 : isMobile ? 0.55 : 1;

  const y = useTransform(progress, [0, 1], [speed * factor, -speed * factor]);
  const x = useTransform(progress, [0, 1], [xSpeed * factor, -xSpeed * factor]);
  const scale = useTransform(progress, [0, 1], scaleTo ? [scaleTo[0], scaleTo[1]] : [1, 1]);

  return (
    <motion.div
      aria-hidden={className?.includes('pointer-events-none') ? true : undefined}
      className={className}
      style={{ ...style, x, y, scale, willChange: 'transform' }}
    >
      {children}
    </motion.div>
  );
}

/** Section wrapper that provides its own scroll progress to a render function. */
export function Scene({
  id,
  className,
  children,
  labelledBy,
}: {
  id: string;
  className?: string;
  labelledBy?: string;
  children: (progress: MotionValue<number>) => ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const progress = useSectionProgress(ref);

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={labelledBy}
      className={`relative w-full overflow-hidden ${className ?? ''}`}
    >
      {children(progress)}
    </section>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
