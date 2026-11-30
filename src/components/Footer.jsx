import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

export default function Footer({ couple, eventDate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 px-4 text-center border-t border-[#4A4238]/15 mt-6 bg-[#F7F1EB]">
      <div className="max-w-md mx-auto flex flex-col items-center space-y-3">
        <h3 className="font-serif text-lg font-bold tracking-[0.18em] text-[#4A4238] uppercase">
          {couple.primary || 'Abdelrahman & Dina'}
        </h3>

        <p className="font-serif text-xs text-[#4A4238]/70 tracking-wide">
          {eventDate.display || 'December 11, 2026'}
        </p>

        <button
          onClick={scrollToTop}
          className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#4A4238] text-white text-[11px] font-serif uppercase tracking-wider hover:bg-[#393229] transition-colors cursor-pointer shadow-xs"
        >
          <ArrowUp className="w-3 h-3" />
          <span>Back to Top</span>
        </button>

        <p className="text-[10px] text-[#4A4238]/45 tracking-wider uppercase pt-3 flex items-center justify-center gap-1">
          Made with <Heart className="w-2.5 h-2.5 text-[#4A4238] fill-[#4A4238]" /> for {couple.primary || 'Abdelrahman & Dina'}
        </p>
      </div>
    </footer>
  );
}
