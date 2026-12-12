import { GalleryItem } from '../types';

// 26 photos from the Analytrix 2026 folder, shown in the event page archive.
export const ANALYTRIX_2026_GALLERY: GalleryItem[] = Array.from({ length: 26 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');

  return {
    id: `ax26-${number}`,
    title: `Analytrix 2026 · Frame ${number}`,
    subtitle: 'Datathon awards and data conclave',
    category: 'archive' as const,
    imageUrl: `/assets/gallery/analytrix_26/photo_${number}.jpeg`,
    meta: 'TCET Seminar Hall // 2026',
  };
});
