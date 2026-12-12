export type PageId = 'home' | 'team' | 'events' | 'analytrix' | 'alumni' | 'gallery' | 'publication';

export interface NavigationItem {
  id: PageId | 'contact' | 'zephyr';
  label: string;
  href: string;
  /** Link to a separate HTML page, so the browser must load it in full. */
  fullPage?: boolean;
}

export interface SceneController {
  setActive(active: boolean): void;
  setReveal(progress: number): void;
  dispose(): void;
}

export interface RenderQuality {
  low: boolean;
  mobile: boolean;
  dpr: number;
  fps: number;
  particles: number;
  reflectionSize: number;
  reflectionInterval: number;
}
