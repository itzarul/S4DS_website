import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ALBUMS, GALLERY_ITEMS, type GalleryItem } from './galleryData';
import './gallery.css';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_FRAMES = [
  { src: '/assets/gallery/zephyr_day1/photo_04.webp', label: 'Zephyr // Day 01' },
  { src: '/assets/gallery/analytrix_datathon/photo_01.jpeg', label: 'Datathon // Sprint' },
  { src: '/assets/gallery/clash_of_prompt/photo_01.webp', label: 'Clash // Prompt' },
];

function GalleryFrames({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const yA = useTransform(scrollYProgress, [0, 1], ['-8%', '10%']);
  const yB = useTransform(scrollYProgress, [0, 1], ['6%', '-10%']);
  const yC = useTransform(scrollYProgress, [0, 1], ['-4%', '6%']);
  const offsets = [yA, yB, yC];
  const marks = ['a', 'b', 'c'] as const;

  return (
    <div className="gallery-frames" ref={ref} aria-hidden="true">
      {HERO_FRAMES.map((frame, index) => (
        <motion.span
          key={frame.src}
          className={`gallery-frame gallery-frame--${marks[index]}`}
          style={reduce ? undefined : { y: offsets[index] }}
          initial={reduce ? false : { opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 + index * 0.1 }}
        >
          <img src={frame.src} alt="" loading="eager" decoding="async" />
          <span className="gallery-frame-label">{frame.label}</span>
        </motion.span>
      ))}
    </div>
  );
}

export function Gallery() {
  const reduce = useReducedMotion() === true;
  const [selectedAlbum, setSelectedAlbum] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'storybooks'>('grid');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const photosSectionRef = useRef<HTMLElement | null>(null);

  const selectAlbum = useCallback((albumKey: string) => {
    setSelectedAlbum(albumKey);
    setViewMode('grid');
    requestAnimationFrame(() => {
      photosSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const filteredPhotos = useMemo(() => {
    if (selectedAlbum === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.albumKey === selectedAlbum);
  }, [selectedAlbum]);

  const activeIndex = useMemo(() => {
    if (!activePhoto) return -1;
    return filteredPhotos.findIndex((photo) => photo.id === activePhoto.id);
  }, [activePhoto, filteredPhotos]);

  const showNext = useCallback(() => {
    if (activeIndex === -1 || filteredPhotos.length === 0) return;
    setActivePhoto(filteredPhotos[(activeIndex + 1) % filteredPhotos.length]);
  }, [activeIndex, filteredPhotos]);

  const showPrev = useCallback(() => {
    if (activeIndex === -1 || filteredPhotos.length === 0) return;
    setActivePhoto(filteredPhotos[(activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length]);
  }, [activeIndex, filteredPhotos]);

  useEffect(() => {
    if (!activePhoto) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePhoto(null);
      else if (event.key === 'ArrowRight') showNext();
      else if (event.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhoto, showNext, showPrev]);

  const activeAlbum = useMemo(() => {
    if (selectedAlbum === 'all') return null;
    return ALBUMS.find((album) => album.key === selectedAlbum) || null;
  }, [selectedAlbum]);

  const albumCount = useCallback(
    (key: string) => GALLERY_ITEMS.filter((photo) => photo.albumKey === key).length,
    [],
  );

  return (
    <div className="portal gallery-portal">
      <div className="portal-atmosphere" aria-hidden="true">
        <div className="portal-grid-bg" />
        <div
          className="portal-glow"
          style={{ top: '-18%', right: '-8%', width: '50vw', height: '50vw' }}
        />
        <div
          className="portal-glow"
          style={{ bottom: '10%', left: '-12%', width: '46vw', height: '46vw', opacity: 0.65 }}
        />
        <div className="portal-scan" />
        <div className="portal-vignette" />
      </div>

      <div className="portal-shell">
        {/* ---- hero ---- */}
        <section className="gallery-hero">
          <div className="gallery-hero-copy">
            <motion.p
              className="portal-kicker"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              TCET CAPTURE × S4DS ARCHIVE
            </motion.p>

            <h1 className="portal-display gallery-hero-title">
              {['VISUAL', 'CHRONICLES'].map((line, index) => (
                <span className="portal-line" key={line}>
                  <motion.span
                    className={index === 0 ? 'is-outline' : undefined}
                    initial={reduce ? false : { y: '112%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.05, ease: EASE, delay: 0.1 + index * 0.08 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="portal-body gallery-hero-lede"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.42 }}
            >
              Curated event photography from Clash of Prompt, Analytrix, the Analytrix Data Conclave,
              Alumni Meet, and Zephyr Tech Days 1–3. Filter, open and inspect every frame without
              leaving the site.
            </motion.p>

            <motion.div
              className="gallery-credits"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
            >
              <span className="gallery-credit gallery-credit--accent">
                Captured by TCET Capture
              </span>
              <span className="gallery-credit">@tcet_capture</span>
              <span className="gallery-credit">tcap@tcetmumbai.in</span>
            </motion.div>
          </div>

          <GalleryFrames reduce={reduce} />
        </section>

        <div
          style={{ marginTop: 'clamp(18px, 2.6svh, 34px)' }}
          className="portal-marquee"
          aria-hidden="true"
        >
          <div className="portal-marquee-track">
            {[0, 1].map((copy) => (
              <div className="portal-marquee-group" key={copy}>
                <span>64 FRAMES</span>
                <em>✦</em>
                <span>08 ALBUMS</span>
                <em>✦</em>
                <span>EVEN SEM 2026</span>
                <em>✦</em>
                <span>SHOT ON SITE</span>
                <em>✦</em>
              </div>
            ))}
          </div>
        </div>

        {/* ---- toolbar ---- */}
        <section className="gallery-toolbar" aria-label="Gallery filters">
          <div className="gallery-toolbar-inner">
            <div className="gallery-chips">
              <button
                type="button"
                className="gallery-chip"
                aria-pressed={selectedAlbum === 'all'}
                onClick={() => selectAlbum('all')}
              >
                {selectedAlbum === 'all' && (
                  <motion.span
                    layoutId="gallery-chip-fill"
                    className="gallery-chip-fill"
                    style={{ zIndex: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>
                  All frames
                  <span className="gallery-chip-count">{GALLERY_ITEMS.length}</span>
                </span>
              </button>

              {ALBUMS.map((album) => {
                const isActive = selectedAlbum === album.key;
                return (
                  <button
                    key={album.key}
                    type="button"
                    className="gallery-chip"
                    aria-pressed={isActive}
                    onClick={() => selectAlbum(album.key)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="gallery-chip-fill"
                        className="gallery-chip-fill"
                        style={{ zIndex: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>
                      {album.title.replace('Zephyr 2026 - ', '')}
                      <span className="gallery-chip-count">{albumCount(album.key)}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="gallery-tabs" role="tablist" aria-label="Gallery view">
              {(['grid', 'storybooks'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === mode}
                  className="gallery-tab"
                  onClick={() => setViewMode(mode)}
                >
                  {viewMode === mode && (
                    <motion.span
                      layoutId="gallery-tab-fill"
                      className="gallery-tab-fill"
                      style={{ zIndex: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>
                    {mode === 'grid' ? 'Grid' : 'Albums'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ---- album banner ---- */}
        <AnimatePresence initial={false}>
          {activeAlbum && (
            <motion.div
              className="gallery-album-banner"
              initial={reduce ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div>
                <span className="portal-label">Showing album</span>
                <h2>{activeAlbum.title}</h2>
                <p>{activeAlbum.description}</p>
              </div>
              <button type="button" className="gallery-reset" onClick={() => selectAlbum('all')}>
                Clear filter ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- grid view ---- */}
        {viewMode === 'grid' ? (
          <section ref={photosSectionRef} style={{ scrollMarginTop: '9rem' }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div layout className="gallery-grid">
                {filteredPhotos.map((item, index) => (
                  <motion.button
                    layout
                    key={item.id}
                    type="button"
                    className="gallery-card portal-brackets"
                    onClick={() => setActivePhoto(item)}
                    aria-label={`Open ${item.title}`}
                    initial={reduce ? false : { opacity: 0, y: 30, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.5,
                      ease: EASE,
                      delay: reduce ? 0 : Math.min(index * 0.03, 0.3),
                    }}
                  >
                    <span className="gallery-card-media">
                      <span className="gallery-card-tag">{item.category}</span>
                      <span className="gallery-card-index">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <img
                        src={item.rawUrl ?? item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = item.image;
                        }}
                      />
                      <span className="gallery-card-open">Open frame</span>
                    </span>
                    <span className="gallery-card-body">
                      <span className="gallery-card-title">{item.title}</span>
                      <span className="gallery-card-caption">{item.caption}</span>
                      <span className="gallery-card-meta">
                        <span>{item.albumTitle}</span>
                        <span>
                          {item.width}×{item.height}
                        </span>
                      </span>
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            </AnimatePresence>

            {filteredPhotos.length === 0 && (
              <p className="gallery-empty">No frames in this album yet.</p>
            )}
          </section>
        ) : (
          <section className="gallery-albums">
            {ALBUMS.filter((album) => selectedAlbum === 'all' || album.key === selectedAlbum).map(
              (album, albumIndex) => {
                const albumPhotos = GALLERY_ITEMS.filter((photo) => photo.albumKey === album.key);
                return (
                  <motion.article
                    key={album.key}
                    className="gallery-album"
                    initial={reduce ? false : { opacity: 0, y: 34 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.65, ease: EASE, delay: albumIndex * 0.04 }}
                  >
                    <header className="gallery-album-head">
                      <div>
                        <span className="portal-kicker">{album.category}</span>
                        <h3>{album.title}</h3>
                        <p>{album.description}</p>
                      </div>
                      <span className="gallery-album-count">
                        {albumPhotos.length} frames • {album.date}
                      </span>
                    </header>

                    <div className="gallery-album-grid">
                      {albumPhotos.map((photo) => (
                        <button
                          type="button"
                          key={photo.id}
                          className="gallery-thumb"
                          onClick={() => setActivePhoto(photo)}
                          aria-label={`Open ${photo.title}`}
                        >
                          <img
                            src={photo.rawUrl ?? photo.image}
                            alt={photo.title}
                            loading="lazy"
                            decoding="async"
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = photo.image;
                            }}
                          />
                          <span className="gallery-thumb-caption">{photo.title}</span>
                        </button>
                      ))}
                    </div>
                  </motion.article>
                );
              },
            )}
          </section>
        )}

        {/* ---- crew band ---- */}
        <motion.section
          className="gallery-crew"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <div className="gallery-crew-grid">
            <div>
              <span className="portal-kicker">Official media team</span>
              <h3>TCET Capture</h3>
              <p>
                Every frame here was shot by the TCET Capture crew during Even Semester 2026
                events. Credits stay with the crew — the S4DS archive only hosts and frames them.
              </p>
            </div>
            <div className="gallery-credits">
              <span className="gallery-credit gallery-credit--accent">Instagram @tcet_capture</span>
              <span className="gallery-credit">tcap@tcetmumbai.in</span>
              <span className="gallery-credit">{GALLERY_ITEMS.length} frames online</span>
            </div>
          </div>
        </motion.section>

        <div className="portal-next" style={{ marginTop: 'clamp(26px, 4svh, 50px)' }}>
          <a href="/events.html">
            <span className="portal-label">Event portals</span>
            <span className="portal-next-title">Events</span>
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
          <span className="portal-label">S4DS // VISUAL ARCHIVE</span>
          <span className="portal-label">TCET, Mumbai</span>
        </div>
      </div>

      {/* ---- lightbox ---- */}
      {createPortal(
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              className="gallery-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`${activePhoto.title} preview`}
              onClick={() => setActivePhoto(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                className="gallery-lightbox-panel"
                onClick={(event) => event.stopPropagation()}
                initial={reduce ? false : { opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98, y: 10 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <button
                  type="button"
                  className="gallery-lightbox-close"
                  onClick={() => setActivePhoto(null)}
                  aria-label="Close preview"
                >
                  ✕
                </button>

                <div className="gallery-lightbox-top">
                  <div className="gallery-lightbox-top-left">
                    <span className="gallery-lightbox-tag">{activePhoto.category}</span>
                    <span>
                      Frame {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredPhotos.length).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="portal-label">← → browse • Esc to close</span>
                </div>

                <div className="gallery-lightbox-stage">
                  <img
                    key={activePhoto.id}
                    src={activePhoto.rawUrl ?? activePhoto.image}
                    alt={activePhoto.title}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = activePhoto.image;
                    }}
                  />
                  <button
                    type="button"
                    className="gallery-lightbox-nav gallery-lightbox-nav--prev"
                    onClick={showPrev}
                    aria-label="Previous photo"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="gallery-lightbox-nav gallery-lightbox-nav--next"
                    onClick={showNext}
                    aria-label="Next photo"
                  >
                    →
                  </button>
                </div>

                <div className="gallery-lightbox-bottom">
                  <div>
                    <h3>{activePhoto.title}</h3>
                    <p>{activePhoto.caption}</p>
                    <span className="portal-label" style={{ display: 'block', marginTop: 6 }}>
                      {activePhoto.albumTitle} • {activePhoto.width}×{activePhoto.height} px
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="gallery-reset" onClick={showPrev}>
                      ← Prev
                    </button>
                    <button
                      type="button"
                      className="gallery-reset"
                      onClick={showNext}
                      style={{ borderColor: 'var(--blue)', color: 'var(--blue)' }}
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
