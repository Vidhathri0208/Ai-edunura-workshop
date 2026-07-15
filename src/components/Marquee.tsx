import React from 'react';
import { MARQUEE_ITEMS } from '../data';

export const Marquee: React.FC = () => {
  return (
    <div className="h-12 border-t border-b border-slate-200 flex items-center overflow-hidden bg-white select-none py-1">
      <div className="animate-marquee flex whitespace-nowrap text-[10px] uppercase tracking-[0.5em] font-medium text-slate-400">
        {MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((item, index) => (
          <React.Fragment key={index}>
            <span className="px-8 text-slate-500 hover:text-[#FF6B00] transition-colors cursor-default">{item}</span>
            <span className="px-4 text-[#FF6B00]/50">●</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
