import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

import { Layer, useSectionProgress } from '../parallax';
import workshopAsset from '../../assets/workshop-hq.webp';
import beachAsset from '../../assets/beach-scene-hq.webp';
import woodAsset from '../../assets/battle-log-board-tex-hq.webp';
import rewardsBoardAsset from '../../assets/rewards-board-clean-hq.webp';
import battleLogTitleAsset from '../../assets/battle-log-title-hq.webp';
import cloudsAsset from '../../assets/clouds-hq.webp';
import storyHeaderAsset from '../../assets/battle-story-header-hq.webp';
// Local copies of the event photos (public/photos) so they load on any
// device/network — no dependency on the Lovable cloud asset proxy.
const qualifiersPhoto = '/photos/IMG_9918.JPG';
const rngPhoto = '/photos/DSC0662.JPG';
const reversePhoto = '/photos/DSC0617.JPG';

const STORIES = [
  {
    title: 'The Qualifiers',
    photo: qualifiersPhoto,
    photoAlt: 'An event speaker addressing participants in the computer lab',
    body: '50 teams entered the arena, but only 25 survived the qualifying image generation round. A huge shoutout to our AI & Data Science Alumni Chief Guest for officially kicking off the battle!',
  },
  {
    title: 'Round 1: RNG Image Generation',
    photo: rngPhoto,
    photoAlt: 'Teams working at computers during the prompt engineering battle',
    body: 'Luck meets skill. Teams drew a random number and had to craft the perfect prompt to generate an image based on their mystery topic.',
  },
  {
    title: 'Round 2: Reverse Prompting',
    photo: reversePhoto,
    photoAlt: 'Participants and event guests reviewing work at a computer',
    body: 'The ultimate test of vision. Teams were shown a complex AI-generated image and had to completely reverse-engineer the prompt to recreate it from scratch.',
  },
];

/** Where each torch sits along the wooden track (0 → 1 of the scroll). */
const TORCH_MARKS = [0.14, 0.5, 0.86];

/**
 * A torch bolted to the track. It stays dark until the travelling flame
 * reaches its mark, then the ember catches and the halo blooms.
 * Fully scroll-linked — nothing autoplays.
 */
function RailTorch({ at, progress }: { at: number; progress: MotionValue<number> }) {
  const lit = useTransform(progress, [at - 0.07, at - 0.015], [0, 1]);

  return (
    <span className="battle-torch" style={{ left: `${at * 100}%` }} aria-hidden>
      <motion.span className="battle-torch-halo" style={{ opacity: lit }} />
      <span className="battle-torch-stick" />
      <span className="battle-torch-cup" />
      <motion.span className="battle-torch-flame" style={{ opacity: lit, scale: lit }}>
        <span className="battle-flame-outer" />
        <span className="battle-flame-mid" />
        <span className="battle-flame-core" />
      </motion.span>
      <motion.span className="battle-torch-embers" style={{ opacity: lit }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className="battle-ember"
            style={
              {
                '--e-x': `${(i % 3) * 17 - 17}px`,
                '--e-rise': `${46 + (i % 4) * 13}px`,
                '--e-dur': `${0.85 + (i % 5) * 0.3}s`,
                '--e-delay': `${i * 0.31}s`,
              } as CSSProperties
            }
          />
        ))}
      </motion.span>
    </span>
  );
}

/** #4 — the shadow that lifts off a panel, letting the torch wash spill in. */
function LightReveal() {
  const reduced = useReducedMotion();
  if (reduced)
    return (
      <span aria-hidden className="battle-lamplight" style={{ opacity: 1 }}>
        <span className="battle-lamplight-wash" />
      </span>
    );
  return (
    <>
      <motion.span
        aria-hidden
        className="battle-veil"
        initial={{ opacity: 0.92 }}
        whileInView={{ opacity: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
      />
      <motion.span
        aria-hidden
        className="battle-lamplight"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
      >
        <span className="battle-lamplight-wash" />
        <span className="battle-lamplight-flicker" />
      </motion.span>
    </>
  );
}

function BattleChapter({
  story,
  index,
  count,
  progress,
}: {
  story: (typeof STORIES)[number];
  index: number;
  count: number;
  progress: MotionValue<number>;
}) {
  // Each panel owns a slice of the pinned travel, so its inner layers drift as
  // it crosses the viewport — independent of where the page happens to sit.
  const panel = useTransform(progress, [index / count, (index + 1) / count], [0, 1]);

  return (
    <article className="battle-chapter battle-panel" aria-labelledby={`battle-chapter-${index}`}>
      <Layer progress={panel} speed={10} className="battle-story-depth">
        <div className="battle-board relative" style={{ backgroundImage: `url(${woodAsset})` }}>
          <span aria-hidden className="battle-bolt battle-bolt-tl" />
          <span aria-hidden className="battle-bolt battle-bolt-tr" />
          <span aria-hidden className="battle-bolt battle-bolt-bl" />
          <span aria-hidden className="battle-bolt battle-bolt-br" />
          <header
            className="battle-board-header relative z-10"
            style={{ backgroundImage: `url(${storyHeaderAsset})` }}
          >
            <h3 id={`battle-chapter-${index}`} className="battle-card-title">
              {index > 0 && <span className="battle-round-label">Round {index}</span>}
              <span>{index === 0 ? story.title : story.title.replace(/^Round \d: /, '')}</span>
            </h3>
          </header>
          <div className="battle-board-info relative z-10">
            <p className="battle-card-body">{story.body}</p>
          </div>
        </div>
      </Layer>

      <Layer
        progress={panel}
        speed={-28}
        xSpeed={index % 2 ? 8 : -8}
        scaleTo={[0.98, 1.03]}
        className="battle-photo-depth"
      >
        <div className="battle-photo-frame" style={{ backgroundImage: `url(${woodAsset})` }}>
          <div className={`battle-photo-window battle-photo-state-${index}`}>
            <img
              src={story.photo}
              alt={story.photoAlt}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover ${index === 2 ? 'object-left' : 'object-center'}`}
            />
          </div>
          <span aria-hidden className="battle-bolt battle-bolt-tl" />
          <span aria-hidden className="battle-bolt battle-bolt-tr" />
          <span aria-hidden className="battle-bolt battle-bolt-bl" />
          <span aria-hidden className="battle-bolt battle-bolt-br" />
        </div>
      </Layer>

      <LightReveal />
    </article>
  );
}

export function BattleLog() {
  const ref = useRef<HTMLElement>(null);
  const progress = useSectionProgress(ref);
  const reduced = useReducedMotion();

  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Distance the track has to travel horizontally. The row layout is driven by
  // CSS media queries (not by this state), so the very first layout effect
  // already measures the wide layout — no deadlock, no flash. Only reduced-
  // motion users get the stacked fallback, where the measurement collapses to
  // 0 and nothing pins.
  const [overflow, setOverflow] = useState(0);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      // The track pins and slides sideways at every breakpoint (the CSS row
      // layout matches at every width). Only reduced-motion users get the
      // plain stacked flow, which never pins.
      if (reduced) {
        setOverflow((prev) => (prev === 0 ? prev : 0));
        return;
      }
      const last = track.lastElementChild;
      if (!last) return;
      const trackRect = track.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();
      const padding = parseFloat(getComputedStyle(track).paddingRight) || 0;
      const width = lastRect.right - trackRect.left + padding;
      const next = Math.max(0, Math.ceil(width) - window.innerWidth);
      setOverflow((prev) => (next === prev ? prev : next));
    };

    measure();
    const late = window.setTimeout(measure, 600);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(track);
      if (track.lastElementChild) observer.observe(track.lastElementChild);
    }

    return () => {
      window.clearTimeout(late);
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [reduced]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 210, damping: 40, mass: 0.4 });

  const x = useTransform(p, [0, 1], [0, -overflow]);
  const runnerLeft = useTransform(p, [0, 1], ['1.5%', '98.5%']);
  const rewardProgress = useTransform(p, [0.7, 1], [0, 1]);

  return (
    <section
      ref={ref}
      id="battle-log"
      aria-labelledby="battle-log-title"
      className="battle-log relative w-full"
    >
      <div id="highlights" className="absolute top-0" aria-hidden />

      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="battle-scenery battle-scenery-workshop">
          <Layer progress={progress} speed={56} scaleTo={[1.14, 1.24]} className="absolute inset-0">
            <img
              src={workshopAsset}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-[70%_center]"
            />
          </Layer>
        </div>
        <div className="battle-scenery battle-scenery-beach">
          <Layer progress={progress} speed={56} scaleTo={[1.12, 1.18]} className="absolute inset-0">
            <img
              src={beachAsset}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </Layer>
        </div>
        <div className="battle-atmosphere absolute inset-0" />
        <Layer progress={progress} speed={18} xSpeed={24} className="battle-scenery-mist">
          <img
            src={cloudsAsset}
            alt=""
            loading="lazy"
            className="h-full w-full max-w-none object-cover"
          />
        </Layer>
        {/* drifting cloud sheets across the panels (top strip removed: it sat
            on the title seam and made the join obvious) */}
        {['top-[43%]', 'bottom-[-4%]'].map((position, i) => (
          <Layer
            key={position}
            progress={progress}
            speed={30 + i * 20}
            xSpeed={i % 2 ? -50 : 40}
            className={`absolute inset-x-[-25%] ${position} opacity-60`}
          >
            <img src={cloudsAsset} alt="" loading="lazy" className="w-full max-w-none blur-[8px]" />
          </Layer>
        ))}
      </div>

      <div className="battle-content relative z-30 mx-auto max-w-6xl px-5 md:px-8">
        {/* #24 — static title plaque, rendered from the supplied artwork. */}
        <h2 id="battle-log-title" className="battle-heading">
          <img
            src={battleLogTitleAsset}
            alt="Battle Log"
            className="battle-heading-art"
            draggable={false}
          />
        </h2>
      </div>

      {/* #15 — pinned horizontal track, full bleed. On phones the wrapper
          stays auto-height and the panels simply stack vertically. */}
      <div
        ref={wrapRef}
        className="battle-hscroll relative z-30 w-full"
        style={overflow > 0 ? { height: `calc(100svh + ${overflow}px)` } : undefined}
      >
        <div className="battle-hscroll-pin">
          <motion.div ref={trackRef} className="battle-hscroll-track" style={{ x }}>
            {STORIES.map((story, index) => (
              <BattleChapter
                key={story.title}
                story={story}
                index={index}
                count={STORIES.length + 1}
                progress={p}
              />
            ))}

            <div id="rewards" className="battle-panel battle-panel-rewards" aria-label="Rewards">
              <Layer progress={rewardProgress} speed={-22} scaleTo={[0.98, 1.02]}>
                <img
                  src={rewardsBoardAsset}
                  alt="Rewards: AICTE points for participation, goodies for winners, and a participation e-certificate, with the builder beside the board."
                  loading="lazy"
                  className="battle-rewards-art"
                />
              </Layer>
              <LightReveal />
            </div>
          </motion.div>

          {/* #31 + #33 — the wooden track with its torches, plus the flame
              that runs along it as you scroll. */}
          <div className="battle-rail" aria-hidden>
            <span className="battle-rail-plank" style={{ backgroundImage: `url(${woodAsset})` }} />
            <span className="battle-rail-nubs">
              {Array.from({ length: 13 }).map((_, i) => (
                <span key={i} className="battle-rail-nub" style={{ left: `${(i / 12) * 100}%` }} />
              ))}
            </span>
            {TORCH_MARKS.map((at) => (
              <RailTorch key={at} at={at} progress={p} />
            ))}
            <motion.span className="battle-rail-runner" style={{ left: runnerLeft }}>
              <span className="battle-rail-runner-flame">
                <span className="battle-flame-outer" />
                <span className="battle-flame-mid" />
                <span className="battle-flame-core" />
              </span>
              <span className="battle-rail-runner-wisp" />
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}
