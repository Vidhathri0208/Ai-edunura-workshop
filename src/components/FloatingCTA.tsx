import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FloatingCTAProps {
  onOpenBooking: () => void;
}

export const FloatingCTA: React.FC<FloatingCTAProps> = ({ onOpenBooking }) => {
  return (
    <button 
      onClick={onOpenBooking}
      className="fixed bottom-6 right-6 z-40 bg-[#FF6B00] text-white px-6 py-4 rounded-full shadow-2xl uppercase tracking-widest font-extrabold text-xs hover:scale-105 hover:bg-slate-900 transition-all duration-300 flex items-center gap-2 group"
    >
      Secure My Spot
      <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
    </button>
  );
};
