import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';

import backgroundAsset from '../../assets/background-1-hq.webp';
import mountainImg from '../../assets/mountain-hq-village.png';
import balloonImg from '../../assets/balloon-hq.png';
import boardAsset from '../../assets/event-board-hq.webp';
import cloudsAsset from '../../assets/clouds-hq.webp';
import { useIsMobile } from '../../hooks/use-mobile';

/**
 * EVENT DETAILS — true layered parallax.
 * Four independent depth layers, each supplied as its own image:
 *   z0  background sky (slowest)
 *   z10 mountain / floating village (medium, bottom anchored)
 *   z20 balloon (fastest, bottom-left)
 *   z30 event details board (scrolls naturally, centred, readable)
 */
export function EventDetails() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 240, damping: 40, mass: 0.4 });

  // Mobile gets reduced travel to avoid jitter on mobile browsers.
  const f = reduced ? 0 : isMobile ? 0.45 : 1;

  // The balloon is the fastest layer: on desktop it rides a touch quicker than
  // the rest of the scene; mobile and reduced-motion travel stay unchanged.
  const balloonF = reduced ? 0 : isMobile ? 0.45 : 1.2;

  const bgY = useTransform(p, [0, 1], [30 * f, -30 * f]);
  const bgScale = useTransform(p, [0, 1], [1.08, 1.14]);
  // The mountain is heavy rock: it barely drifts compared to the balloon.
  const mountainY = useTransform(p, [0, 1], [26 * f, -26 * f]);
  const mistX = useTransform(p, [0, 1], [-40 * f, 40 * f]);
  const mistX2 = useTransform(p, [0, 1], [50 * f, -50 * f]);
  const mistX3 = useTransform(p, [0, 1], [-70 * f, 70 * f]);
  const mistX4 = useTransform(p, [0, 1], [34 * f, -34 * f]);
  const balloonY = useTransform(p, [0, 1], [220 * balloonF, -220 * balloonF]);
  const balloonX = useTransform(p, [0, 1], [-20 * balloonF, 30 * balloonF]);
  const boardY = useTransform(p, [0, 1], [40 * f, -40 * f]);

  return (
    <section
      id="event-details"
      ref={ref}
      aria-labelledby="details-title"
      className="relative w-full min-h-[100svh] overflow-hidden bg-[oklch(0.3_0.06_250)]"
    >
      {/* Layer 1 — background sky (slowest) */}
      <motion.div
        aria-hidden
        className="absolute inset-0 z-0 bg-[oklch(0.3_0.06_250)]"
        style={{ y: bgY, scale: bgScale, willChange: 'transform' }}
      >
        <img
          src={backgroundAsset}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[center_bottom] md:object-center"
        />
      </motion.div>

      {/* soft brightness normaliser so this scene matches its neighbours */}
      <div
        aria-hidden
        className="absolute inset-0 z-[5]"
        style={{
          background:
            'linear-gradient(180deg, oklch(0.2 0.05 260 / 0.7) 0%, oklch(0.2 0.05 260 / 0.12) 32%, oklch(0.2 0.05 260 / 0.2) 68%, oklch(0.2 0.05 260 / 0.8) 100%)',
        }}
      />

      {/* Layer 2a — haze sheet BEHIND the rock so the silhouette sits inside
          atmosphere rather than on a flat sky */}
      <motion.img
        aria-hidden
        src={cloudsAsset}
        alt=""
        loading="lazy"
        style={{ x: mistX3, willChange: 'transform' }}
        className="pointer-events-none absolute inset-x-[-30%] bottom-[10%] z-[8] w-[160%] max-w-none opacity-25 blur-[14px]"
      />

      {/* Layer 2 — mountain / floating village (slow, heavy, bottom aligned) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center"
        style={{ y: mountainY, willChange: 'transform' }}
      >
        <img
          src={mountainImg}
          alt=""
          loading="lazy"
          className="w-[210%] max-w-none object-contain object-bottom md:w-[96%] md:max-h-[82vh] lg:w-[102%] lg:max-h-[94vh]"
          style={{
            WebkitMaskImage:
              'linear-gradient(180deg, #000 0%, #000 78%, rgba(0,0,0,0.45) 92%, transparent 100%)',
            maskImage:
              'linear-gradient(180deg, #000 0%, #000 78%, rgba(0,0,0,0.45) 92%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Layer 2b — drifting mist that wraps the rock edges so the cutout
          silhouette dissolves into the sky instead of looking pasted on */}
      <motion.img
        aria-hidden
        src={cloudsAsset}
        alt=""
        loading="lazy"
        style={{ x: mistX, willChange: 'transform' }}
        className="pointer-events-none absolute inset-x-[-18%] bottom-[-4%] z-[12] w-[126%] max-w-none opacity-35 blur-[6px] md:bottom-[-8%]"
      />
      <motion.img
        aria-hidden
        src={cloudsAsset}
        alt=""
        loading="lazy"
        style={{ x: mistX2, willChange: 'transform' }}
        className="pointer-events-none absolute inset-x-[-24%] bottom-[10%] z-[11] w-[138%] max-w-none opacity-22 blur-[10px]"
      />
      {/* thin wisp crossing the statue shoulders */}
      <motion.img
        aria-hidden
        src={cloudsAsset}
        alt=""
        loading="lazy"
        style={{ x: mistX4, willChange: 'transform' }}
        className="pointer-events-none absolute inset-x-[-20%] bottom-[26%] z-[14] w-[130%] max-w-none opacity-[0.12] blur-[16px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[13] h-[32%]"
        style={{
          background:
            'linear-gradient(180deg, oklch(0.32 0.05 258 / 0) 0%, oklch(0.28 0.05 258 / 0.45) 55%, oklch(0.2 0.05 260 / 0.85) 100%)',
        }}
      />

      {/* Layer 3 — balloon (fastest). OUTER wrapper handles scroll parallax;
          INNER wrapper carries the same idle bob the hero airship uses. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-[6%] left-[2%] z-20 w-[26vw] max-w-[168px] md:bottom-[10%] md:left-[5%] md:w-[12vw] md:max-w-[220px]"
        style={{ y: balloonY, x: balloonX, willChange: 'transform' }}
      >
        <div className="hero-airship-bob">
          <img
            src={balloonImg}
            alt=""
            loading="lazy"
            className="w-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
          />
        </div>
      </motion.div>

      {/* Layer 4 — the event details board, as a centred card */}
      <div className="relative z-30 flex min-h-[100svh] items-center justify-center px-3 pt-4 pb-52 md:px-6 md:pt-6 md:pb-12 lg:pb-8 xl:pb-2 2xl:pb-0">
        <motion.div
          style={{ y: boardY, willChange: 'transform' }}
          className="w-[97%] max-w-[500px] md:w-[68%] lg:w-[52%] lg:max-w-[560px] xl:w-[48%] xl:max-w-[560px] 2xl:w-[44%] 2xl:max-w-[540px]"
        >
          <div className="rounded-2xl bg-[oklch(0.18_0.05_265)]/16 p-0.5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-[var(--gold-deep)]/40 backdrop-blur-[1px]">
            <img
              src={boardAsset}
              alt="Event details: Clash of Prompts — the ultimate prompt engineering battle. Date 7 August 2026, time 2:30 PM onwards, venue Seminar Hall-03 TCET, organised by S4DS."
              loading="lazy"
              className="w-full rounded-xl"
            />
          </div>
        </motion.div>
      </div>
      <h2 id="details-title" className="sr-only">
        Event details — Clash of Prompts, 7 August 2026, 2:30 PM onwards, Seminar Hall-03, TCET,
        organised by S4DS
      </h2>
    </section>
  );
}
