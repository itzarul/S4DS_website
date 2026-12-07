import { Hero } from './components/sections/Hero';
import { EventDetails } from './components/sections/EventDetails';
import { BattleLog } from './components/sections/BattleLog';
import { Gallery } from './components/sections/Gallery';
import { FooterScene } from './components/sections/FooterScene';
import { CloudTransition } from './components/CloudTransition';

export function ClashOfPrompts() {
  return (
    <main className="w-full overflow-x-clip bg-background">
      <Hero />
      <CloudTransition />
      <EventDetails />
      <BattleLog />
      <CloudTransition seamless />
      <Gallery />
      <CloudTransition flip seamless />
      <FooterScene />
    </main>
  );
}
