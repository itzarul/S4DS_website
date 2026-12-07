import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useRef, type CSSProperties } from 'react';

import heroBackgroundAsset from '../../assets/hero-parallax-landscape-hq.webp';
import heroTitleAsset from '../../assets/hero-title-v2-hq.webp';
import heroCtaAsset from '../../assets/hero-cta-cropped-hq.webp';
import heroDragonAsset from '../../assets/hero-dragon-cropped-hq.webp';
import cloudsAsset from '../../assets/clouds-hq.webp';
import heroBalloonShip from '../../assets/hero-balloon-ship-clean-hq.webp';
import { useIsMobile } from '../../hooks/use-mobile';

/**
 * Deterministic floating-mote field for the hero's atmosphere.
 * Kept as static data (not random) so SSR and client render identically.
 */
const MOTES = [
  {
    left: '9%',
    bottom: '24%',
    size: 3,
    dur: '19s',
    delay: '0s',
    drift: '16px',
    rise: '150px',
    op: 0.5,
  },
  {
    left: '18%',
    bottom: '42%',
    size: 2,
    dur: '24s',
    delay: '4s',
    drift: '-12px',
    rise: '190px',
    op: 0.38,
  },
  {
    left: '27%',
    bottom: '14%',
    size: 2,
    dur: '21s',
    delay: '9s',
    drift: '10px',
    rise: '140px',
    op: 0.42,
  },
  {
    left: '38%',
    bottom: '30%',
    size: 3,
    dur: '27s',
    delay: '2s',
    drift: '-18px',
    rise: '210px',
    op: 0.32,
  },
  {
    left: '52%',
    bottom: '20%',
    size: 2,
    dur: '22s',
    delay: '12s',
    drift: '14px',
    rise: '170px',
    op: 0.36,
  },
  {
    left: '63%',
    bottom: '44%',
    size: 2,
    dur: '25s',
    delay: '6s',
    drift: '-9px',
    rise: '200px',
    op: 0.34,
  },
  {
    left: '72%',
    bottom: '16%',
    size: 3,
    dur: '20s',
    delay: '15s',
    drift: '12px',
    rise: '150px',
    op: 0.44,
  },
  {
    left: '81%',
    bottom: '38%',
    size: 2,
    dur: '26s',
    delay: '8s',
    drift: '-15px',
    rise: '185px',
    op: 0.38,
  },
  {
    left: '90%',
    bottom: '26%',
    size: 2,
    dur: '23s',
    delay: '1s',
    drift: '8px',
    rise: '160px',
    op: 0.34,
  },
  {
    left: '45%',
    bottom: '52%',
    size: 2,
    dur: '28s',
    delay: '11s',
    drift: '11px',
    rise: '220px',
    op: 0.28,
  },
  {
    left: '14%',
    bottom: '58%',
    size: 2,
    dur: '29s',
    delay: '17s',
    drift: '-13px',
    rise: '240px',
    op: 0.28,
  },
];

/**
 * Hero — a living fantasy scene.
 *
 * Two independent motion systems, deliberately kept on separate elements so
 * they never fight over the same `transform`:
 *   • OUTER wrapper  → Motion, scroll-linked (`useScroll` → `useTransform`).
 *   • INNER wrapper  → CSS keyframes, ambient loops that run while idle.
 *
 * The section stays in normal document flow: no pinning, no scroll hijack,
 * no synthetic page height. It simply parallaxes out as the page scrolls.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 40,
    mass: 0.4,
  });

  // Depth factor: full travel on desktop, halved on mobile, off for reduced motion.
  const f = reduced ? 0 : isMobile ? 0.5 : 1;

  // Balloon + dragon drift a touch quicker per scroll on desktop; mobile and
  // reduced-motion keep their existing travel.
  const bf = reduced ? 0 : isMobile ? 0.5 : 1.2;

  // Camera — one restrained push-in for the whole scene.
  const cameraScale = useTransform(p, [0, 1], [1, 1 + 0.06 * f]);

  // Background landscape — slowest layer, drifts gently downward (parallax lag).
  const bgY = useTransform(p, [0, 1], [0, 20 * f]);

  // Cloud bands — distinct vertical + horizontal rates per band.
  const cloudFarY = useTransform(p, [0, 1], [0, -30 * f]);
  const cloudFarX = useTransform(p, [0, 1], [0, 34 * f]);
  const cloudNearY = useTransform(p, [0, 1], [0, -14 * f]);
  const cloudNearX = useTransform(p, [0, 1], [0, -46 * f]);

  // Midground airship.
  const airshipY = useTransform(p, [0, 1], [0, -58 * bf]);
  const airshipX = useTransform(p, [0, 1], [0, 12 * bf]);

  // Foreground dragon — fastest layer.
  const dragonY = useTransform(p, [0, 1], [0, -92 * bf]);
  const dragonX = useTransform(p, [0, 1], [0, 16 * bf]);

  // Branding + CTA leave a touch quicker than the scenery behind them.
  const titleY = useTransform(p, [0, 1], [0, -76 * f]);
  const titleScale = useTransform(p, [0, 1], [1, 1 + 0.03 * f]);
  const ctaY = useTransform(p, [0, 1], [0, -50 * f]);

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative min-h-[100svh] w-full overflow-hidden bg-background"
    >
      {/* ── SCENE — one camera push-in wraps every scenery layer ─────────── */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{ scale: cameraScale, willChange: 'transform' }}
      >
        {/* Sky / distant landscape — scroll only */}
        <motion.div
          className="absolute inset-x-0 top-[-8%] z-0 h-[116%] overflow-hidden"
          style={{ y: bgY, willChange: 'transform' }}
        >
          <img
            src={heroBackgroundAsset}
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-[68%_center] md:object-[54%_center]"
          />
          <div className="absolute inset-0 bg-background/15" />
        </motion.div>

        {/* Far cloud band — scroll (outer) + ambient drift (inner) */}
        <motion.div
          className="absolute inset-x-[-22%] top-[40%] z-[2]"
          style={{ x: cloudFarX, y: cloudFarY, willChange: 'transform' }}
        >
          <div className="hero-cloud-drift">
            <img
              src={cloudsAsset}
              alt=""
              loading="lazy"
              className="w-full max-w-none opacity-25 blur-[5px]"
            />
          </div>
        </motion.div>

        {/* Near cloud band — opposite direction, its own tempo */}
        <motion.div
          className="absolute inset-x-[-30%] bottom-[-10%] z-[4]"
          style={{ x: cloudNearX, y: cloudNearY, willChange: 'transform' }}
        >
          <div className="hero-cloud-drift-reverse">
            <img
              src={cloudsAsset}
              alt=""
              loading="lazy"
              className="w-full max-w-none opacity-40 blur-[8px]"
            />
          </div>
        </motion.div>

        {/* Airship — midground */}
        <motion.div
          className="absolute top-[4%] left-[2%] z-10 w-[52%] max-w-[560px] md:top-[5%] md:left-[2%] md:w-[27%] md:max-w-[350px]"
          style={{ x: airshipX, y: airshipY, willChange: 'transform' }}
        >
          <div className="hero-airship-bob">
            <img
              src={heroBalloonShip}
              alt=""
              fetchPriority="high"
              className="h-auto w-full drop-shadow-[0_22px_34px_oklch(0.08_0.03_265/0.52)]"
            />
          </div>
        </motion.div>

        {/* Dragon — foreground */}
        <motion.div
          className="absolute bottom-[19%] left-[4%] z-20 w-[38%] max-w-[300px] md:bottom-[15%] md:left-[14%] md:w-[18%] md:max-w-[245px]"
          style={{ x: dragonX, y: dragonY, willChange: 'transform' }}
        >
          <div className="hero-dragon-float">
            <img
              src={heroDragonAsset}
              alt=""
              loading="lazy"
              className="h-auto w-full drop-shadow-[0_18px_28px_oklch(0.08_0.03_265/0.55)]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* ── ATMOSPHERE — restrained, bounded drifting motes ──────────────── */}
      <div aria-hidden className="hero-motes">
        {MOTES.map((m, i) => (
          <span
            key={i}
            className="hero-mote"
            style={
              {
                left: m.left,
                bottom: m.bottom,
                width: `${m.size}px`,
                height: `${m.size}px`,
                '--mote-dur': m.dur,
                '--mote-delay': m.delay,
                '--mote-drift': m.drift,
                '--mote-rise': m.rise,
                '--mote-op': m.op,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* ── BRANDING — title graphic ─────────────────────────────────────── */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[32%] z-30 flex justify-center md:top-[22%]"
        style={{ y: titleY, scale: titleScale, willChange: 'transform' }}
      >
        <img
          src={heroTitleAsset}
          alt=""
          fetchPriority="high"
          className="h-auto w-[86%] max-w-[760px] drop-shadow-[0_22px_30px_oklch(0.08_0.03_265/0.45)] md:w-[46%] md:max-w-[620px]"
        />
      </motion.div>

      <h1 id="hero-title" className="sr-only">
        Clash of Prompts — the ultimate prompt engineering battle
      </h1>

      {/* ── INTERACTION — Enter the Arena CTA (unchanged destination) ─────── */}
      <motion.div
        className="absolute inset-x-0 bottom-[7%] z-40 flex justify-center md:bottom-[6%]"
        style={{ y: ctaY, willChange: 'transform' }}
      >
        <a
          href="#event-details"
          aria-label="Enter the arena"
          style={{ '--hero-cta-mask': `url(${heroCtaAsset})` } as CSSProperties}
          className="hero-cta group block w-[54%] max-w-[260px] cursor-pointer rounded-lg transition-transform duration-200 hover:scale-[1.05] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background md:w-[21%] md:max-w-[290px]"
        >
          <img
            src={heroCtaAsset}
            alt="Enter the arena"
            fetchPriority="high"
            className="h-auto w-full transition-[filter] duration-200 group-hover:drop-shadow-[0_0_26px_oklch(0.82_0.16_82/0.7)] group-active:drop-shadow-[0_0_14px_oklch(0.82_0.16_82/0.55)]"
          />
          <span aria-hidden className="hero-cta-sheen" />
        </a>
      </motion.div>
    </section>
  );
}
