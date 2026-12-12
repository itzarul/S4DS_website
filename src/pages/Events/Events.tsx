import { Fragment } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import './events.css';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ArchiveEvent = {
  index: string;
  tag: string;
  kicker: string;
  title: string;
  copy: string;
  href: string;
  image: string;
  imageAlt: string;
  meta: string[];
  cta: string;
  flip?: boolean;
};

const EVENTS: ArchiveEvent[] = [
  {
    index: '01',
    tag: 'TECHNICAL / ARCHIVE',
    kicker: 'DATA SCIENCE SPRINT',
    title: 'Analytrix',
    copy: 'Our flagship data science programme. A 24-hour datathon, an industry data conclave, and a stage for models, dashboards and research.',
    href: '/events/analytrix.html',
    image: '/assets/gallery/analytrix_datathon/photo_01.jpeg',
    imageAlt: 'Students working on laptops during the Analytrix datathon',
    meta: ['24H SPRINT', 'DATATHON', 'DATA CONCLAVE'],
    cta: 'Enter Analytrix',
  },
  {
    index: '02',
    tag: 'COMMUNITY / PORTAL',
    kicker: 'ALUMNI NETWORK',
    title: 'Alumni Connect',
    copy: 'The bridge between the batch that left and the batch that stayed. Talks, panels and open doors back into the department.',
    href: '/events/alumni.html',
    image: '/assets/gallery/analytrix_dataconclave/photo_04.jpeg',
    imageAlt: 'An audience at an S4DS department event',
    meta: ['PANELS', 'MENTORSHIP', 'ARCHIVE CASE'],
    cta: 'Open Alumni Connect',
    flip: true,
  },
  {
    index: '03',
    tag: 'FEST / SPECTRUM',
    kicker: 'ZEPHYR 2026',
    title: 'Spectrum of Innovation',
    copy: "TCET's flagship technical festival, 29 September to 1 October 2026. Thirteen chapters, 67 competitions and a full week of workshops, gaming arenas and fest chaos.",
    href: '/zephyr.html',
    image: '/assets/gallery/zephyr_day1/photo_04.webp',
    imageAlt: 'Crowd at a Zephyr fest event',
    meta: ['67 COMPETITIONS', '13 CHAPTERS', '29 SEP – 1 OCT'],
    cta: 'Enter Zephyr 2026',
  },
];

const STATS = [
  { value: '03', unit: '', label: 'Event portals' },
  { value: '64', unit: '', label: 'Archived frames' },
  { value: '67', unit: '', label: 'Zephyr competitions' },
  { value: '13', unit: '', label: 'Zephyr chapters' },
];

const MARQUEE = [
  'ANALYTRIX',
  'ALUMNI CONNECT',
  'ZEPHYR 2026',
  'SPECTRUM OF INNOVATION',
  'TCET CAPTURE',
  'S4DS ARCHIVE',
];

function Marquee({ items }: { items: string[] }) {
  const group = (
    <div className="portal-marquee-group">
      {items.map((item) => (
        <Fragment key={item}>
          <span>{item}</span>
          <em>✦</em>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className="portal-marquee" aria-hidden="true">
      <div className="portal-marquee-track">
        {group}
        {group}
      </div>
    </div>
  );
}

function OrbitMark() {
  return (
    <div className="portal-orbit events-orbit-wrap" aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none">
        <g className="portal-orbit-ring" stroke="rgb(146 146 142 / 0.55)">
          <circle cx="100" cy="100" r="96" strokeDasharray="1 7" />
          <circle cx="100" cy="4" r="3" fill="var(--blue)" stroke="none" />
          <circle cx="196" cy="100" r="2" fill="var(--paper)" stroke="none" />
        </g>
        <g className="portal-orbit-ring portal-orbit-ring--reverse" stroke="rgb(62 131 242 / 0.65)">
          <circle cx="100" cy="100" r="74" strokeDasharray="3 12" />
          <rect x="96" y="20" width="8" height="8" fill="var(--blue)" stroke="none" />
        </g>
        <circle cx="100" cy="100" r="52" stroke="rgb(146 146 142 / 0.32)" />
      </svg>
      <div className="portal-orbit-core">
        S4DS
        <br />
        EVENTS
      </div>
    </div>
  );
}

function EventPanel({ item, index }: { item: ArchiveEvent; index: number }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [5.5, -5.5]), {
    stiffness: 140,
    damping: 20,
    mass: 0.4,
  });
  const rotateX = useSpring(useTransform(py, [0, 1], [-3.5, 3.5]), {
    stiffness: 140,
    damping: 20,
    mass: 0.4,
  });

  return (
    <motion.a
      className={`event-panel portal-brackets${item.flip ? ' event-panel--flip' : ''}`}
      href={item.href}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1400 }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width);
        py.set((event.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      initial={reduce ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.05 }}
    >
      <span className="event-panel-media">
        <span className="event-panel-tag">{item.tag}</span>
        <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
      </span>
      <span className="event-panel-sweep" aria-hidden="true" />
      <span className="event-panel-body">
        <span className="event-panel-index">
          <b>{item.index}</b>
          {item.kicker}
        </span>
        <h3 className="event-panel-title">{item.title}</h3>
        <span className="portal-body">{item.copy}</span>
        <span className="event-panel-meta" role="list">
          {item.meta.map((entry) => (
            <span role="listitem" key={entry}>
              {entry}
            </span>
          ))}
        </span>
        <span className="event-panel-cta">
          {item.cta}
          <i aria-hidden="true">↗</i>
        </span>
      </span>
    </motion.a>
  );
}

export function Events() {
  const reduce = useReducedMotion();

  return (
    <div className="portal events-portal">
      <div className="portal-atmosphere" aria-hidden="true">
        <div className="portal-grid-bg" />
        <div
          className="portal-glow"
          style={{ top: '-14%', left: '-6%', width: '52vw', height: '52vw' }}
        />
        <div
          className="portal-glow"
          style={{ bottom: '4%', right: '-10%', width: '44vw', height: '44vw', opacity: 0.7 }}
        />
        <div className="portal-scan" />
        <div className="portal-vignette" />
      </div>

      <div className="portal-shell">
        <section className="events-hero">
          <div className="events-hero-copy">
            <motion.p
              className="portal-kicker"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              S4DS // EVENT ARCHIVE
            </motion.p>

            <motion.h1 className="portal-display events-hero-title">
              {['OUR', 'EVENTS'].map((line, i) => (
                <span className="portal-line" key={line}>
                  <motion.span
                    className={i === 0 ? 'is-outline' : undefined}
                    initial={reduce ? false : { y: '112%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.05, ease: EASE, delay: 0.1 + i * 0.08 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="portal-body events-hero-lede"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.42 }}
            >
              Three doors into the same community: a data sprint, an alumni network, and the annual
              tech fest. Pick one and go in.
            </motion.p>
          </div>

          <div className="events-hero-side">
            <OrbitMark />
            <p className="portal-label">
              Archive status
              <br />
              Fully indexed / 2026
            </p>
          </div>
        </section>

        <motion.div
          className="events-stats"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        >
          {STATS.map((stat) => (
            <div className="events-stat" key={stat.label}>
              <span className="events-stat-value">
                {stat.value}
                {stat.unit && <sup>{stat.unit}</sup>}
              </span>
              <span className="portal-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div style={{ marginTop: 'clamp(28px, 4svh, 58px)' }}>
        <Marquee items={MARQUEE} />
      </div>

      <div className="portal-shell">
        <div className="events-section-head">
          <h2>
            Inside the <em>archive</em>
          </h2>
          <span className="events-count">03 PORTALS — 08 ALBUMS — 64 FRAMES</span>
        </div>

        <div className="events-list">
          {EVENTS.map((item, index) => (
            <EventPanel item={item} index={index} key={item.href} />
          ))}
        </div>

        <div className="events-next-head">
          <h2>Keep moving</h2>
          <span className="portal-label">Every portal opens from the top menu</span>
        </div>

        <div className="portal-next">
          <a href="/gallery.html">
            <span className="portal-label">Visual archive</span>
            <span className="portal-next-title">Gallery</span>
            <span className="portal-next-arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a href="/publication.html">
            <span className="portal-label">Research output</span>
            <span className="portal-next-title">Publication</span>
            <span className="portal-next-arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a href="/team.html">
            <span className="portal-label">The people</span>
            <span className="portal-next-title">Team</span>
            <span className="portal-next-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="portal-signoff">
          <span className="portal-label">S4DS // DATA SCIENCE + AI</span>
          <span className="portal-label">TCET, Mumbai</span>
        </div>
      </div>
    </div>
  );
}
