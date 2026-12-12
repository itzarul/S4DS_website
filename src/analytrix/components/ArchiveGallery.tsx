import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GalleryItem } from '../types';

interface ArchiveGalleryProps {
  items: GalleryItem[];
  onCardClick: (card: GalleryItem) => void;
}

export default function ArchiveGallery({ items, onCardClick }: ArchiveGalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  return (
    <section
      id="gallery-03"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-t border-zinc-900 bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 text-xs font-mono-code text-zinc-500 uppercase tracking-widest">
            <span>ANALYTRIX 2026</span>
            <span>•</span>
            <span>{items.length} PHOTOGRAPHS</span>
          </div>
          <span className="text-xs font-mono-code text-zinc-600 uppercase tracking-widest">
            Datathon awards &amp; data conclave
          </span>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              onClick={() => onCardClick(item)}
              initial={{ opacity: 0, x: -55 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -55 }}
              transition={{
                duration: 0.6,
                delay: Math.min(0.15 + index * 0.04, 0.9),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gallery-shine-card group cursor-pointer relative bg-zinc-950 overflow-visible rounded-none"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-900 rounded-none z-10 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover rounded-none transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
