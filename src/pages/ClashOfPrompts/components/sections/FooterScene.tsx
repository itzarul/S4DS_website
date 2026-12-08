import { Layer, Scene } from '../parallax';
import nightVillage from '../../assets/night-village-hq.webp';
import mist from '../../assets/ground-foreground-hq.webp';

const LINKS = [
  { label: 'Events', href: '/events.html' },
  { label: 'Gallery', href: '/gallery.html' },
  { label: 'S4DS', href: '/' },
];

export function FooterScene() {
  return (
    <Scene id="footer" labelledBy="footer-title" className="bg-background">
      {(p) => (
        <footer className="relative min-h-[70svh] overflow-hidden pb-10 pt-32">
          <Layer
            progress={p}
            speed={25}
            scaleTo={[1.08, 1.14]}
            className="scene-backdrop pointer-events-none absolute inset-0"
          >
            <img
              src={nightVillage}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-75"
            />
            <div className="footer-scene-shade absolute inset-0" />
          </Layer>

          <Layer
            progress={p}
            speed={70}
            className="scene-ground-mist pointer-events-none absolute inset-x-[-8%] bottom-[-10%] opacity-20"
          >
            <img src={mist} alt="" loading="lazy" className="w-full" />
          </Layer>

          <div className="relative z-30 mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 text-center">
            <p className="font-display text-sm tracking-[0.4em] text-gold">S4DS</p>
            <h2 id="footer-title" className="title-carved text-4xl leading-none md:text-6xl">
              CLASH OF PROMPTS
            </h2>

            <nav aria-label="Footer" className="mt-2 flex flex-wrap justify-center gap-6">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="font-display text-lg tracking-wide text-cream/85 transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <p className="mt-6 text-xs tracking-widest text-cream/55">© S4DS — TCET</p>
            <p className="max-w-md text-[11px] leading-relaxed text-cream/40">
              An independent student event. Not affiliated with, endorsed by, or sponsored by any
              commercial game or its publisher.
            </p>
          </div>
        </footer>
      )}
    </Scene>
  );
}
