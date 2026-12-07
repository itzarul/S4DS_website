import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { S4DSLogo } from './S4DSLogo';

export const Header: React.FC = () => {
  return (
    <header className="relative z-30 px-4 sm:px-8 pt-3 sm:pt-4 pb-1 sm:pb-2 flex items-center justify-between gap-3 select-none">
      {/* Left side: Levitating S4DS Logo + Title */}
      <div className="flex items-center gap-3 sm:gap-5 min-w-0">
        {/* Levitating S4DS Logo attached */}
        <div className="flex items-center gap-3 min-w-0">
          <S4DSLogo size={46} />

          {/* Main Title: S4DS ALUMNI CONNECT */}
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight text-black leading-none font-display truncate">
            S4DS ALUMNI CONNECT
          </h1>
        </div>
      </div>

      {/* Right side: Back to Events */}
      <a
        href="/events.html"
        aria-label="Back to Events"
        className="shrink-0 inline-flex items-center gap-2 border-2 border-black bg-white px-2.5 sm:px-3 py-1.5 font-mono-tech text-[10px] sm:text-xs font-bold uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Back to Events</span>
      </a>
    </header>
  );
};
