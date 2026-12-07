import React from 'react';
import { S4DSLogo } from './S4DSLogo';

export const Header: React.FC = () => {
  return (
    <header className="relative z-30 px-4 sm:px-8 pt-3 sm:pt-4 pb-1 sm:pb-2 flex items-center justify-between select-none">
      {/* Left side: Levitating S4DS Logo + Title */}
      <div className="flex items-center gap-3 sm:gap-5">
        {/* Levitating S4DS Logo attached */}
        <div className="flex items-center gap-3">
          <S4DSLogo size={46} />

          {/* Main Title: S4DS ALUMNI CONNECT */}
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight text-black leading-none font-display">
            S4DS ALUMNI CONNECT
          </h1>
        </div>
      </div>
    </header>
  );
};
