import { useEffect, useState } from 'react';

import { Layer, Reveal, Scene } from '../parallax';
import nightVillage from '../../assets/night-village-hq.webp';
import mist from '../../assets/ground-foreground-hq.webp';
// Local copies of the event photos (public/photos) so they load on any
// device/network — no dependency on the Lovable cloud asset proxy.
const groupPhoto = '/photos/DSC0722.JPG';
const presentationPhoto = '/photos/DSC0703.JPG';
const teamPhoto = '/photos/DSC0728.JPG';
const labPhoto = '/photos/IMG_9909.JPG';
const speakerPhoto = '/photos/IMG_9928.JPG';

/**
 * Real event photographs go here — no stock or generated photos are used.
 * Drop uploaded photos in as { src, alt } and the frames + lightbox fill in.
 */
type Photo = { src: string; alt: string };
const PHOTOS: Photo[] = [
  { src: groupPhoto, alt: 'Clash of Prompts participants gathered for a group photograph' },
  { src: presentationPhoto, alt: 'An event guest presenting a memento to an organiser' },
  { src: teamPhoto, alt: 'The event team and guests gathered in the computer lab' },
  { src: labPhoto, alt: 'Participants seated at computers in the event lab' },
  { src: speakerPhoto, alt: 'An event speaker addressing teams in the computer lab' },
];

const FRAME_SPANS = [
  'col-span-2 row-span-2 md:col-span-2 md:row-span-2 aspect-square',
  'aspect-[4/5]',
  'aspect-[4/5]',
  'aspect-[4/3]',
  'aspect-[4/3]',
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const slots = PHOTOS.length > 0 ? PHOTOS : new Array(5).fill(null);

  return (
    <Scene id="gallery" labelledBy="gallery-title" className="min-h-[100svh] bg-background">
      {(p) => (
        <div className="relative min-h-[100svh] py-28">
          {/* Background decoration (slow) */}
          <Layer
            progress={p}
            speed={30}
            scaleTo={[1.1, 1.18]}
            className="scene-backdrop pointer-events-none absolute inset-0"
          >
            <img
              src={nightVillage}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-45"
            />
            <div className="gallery-scene-shade absolute inset-0" />
          </Layer>

          <div className="relative z-30 mx-auto max-w-6xl px-6">
            <Reveal>
              <h2
                id="gallery-title"
                className="title-carved text-center text-4xl leading-none md:text-6xl"
              >
                BATTLE MEMORIES
              </h2>
            </Reveal>

            {/* Frames (medium depth) */}
            <Layer progress={p} speed={70} className="mt-14">
              <div className="grid auto-rows-[minmax(140px,auto)] grid-cols-2 gap-5 md:grid-cols-4">
                {slots.map((photo: Photo | null, i: number) => (
                  <Reveal key={i} delay={i * 0.05} className={FRAME_SPANS[i % 5] ?? ''}>
                    <button
                      type="button"
                      disabled={!photo}
                      onClick={() => photo && setOpen(i)}
                      className="plank group h-full w-full overflow-hidden p-2 transition-transform duration-300 hover:-translate-y-1 disabled:cursor-default"
                      style={{ transform: `rotate(${(i % 2 ? 1 : -1) * 1.2}deg)` }}
                    >
                      {photo ? (
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="h-full w-full rounded-sm bg-background object-contain"
                        />
                      ) : (
                        <span className="flex h-full min-h-28 w-full items-center justify-center rounded-sm bg-[oklch(0.2_0.04_265)]/70 p-3 text-center font-display text-xs tracking-widest text-cream/60">
                          PHOTO INCOMING
                        </span>
                      )}
                    </button>
                  </Reveal>
                ))}
              </div>
            </Layer>
          </div>

          {/* Foreground mist (faster) */}
          <Layer
            progress={p}
            speed={150}
            className="scene-ground-mist pointer-events-none absolute inset-x-[-10%] bottom-[-14%] opacity-25"
          >
            <img src={mist} alt="" loading="lazy" className="w-full" />
          </Layer>

          {open !== null && PHOTOS[open] && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={PHOTOS[open].alt}
              onClick={() => setOpen(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-6 animate-fade-in"
            >
              <img
                src={PHOTOS[open].src}
                alt={PHOTOS[open].alt}
                className="max-h-[85vh] max-w-full rounded-md object-contain shadow-2xl"
              />
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute right-6 top-6 font-display text-lg text-cream"
              >
                CLOSE
              </button>
            </div>
          )}
        </div>
      )}
    </Scene>
  );
}
