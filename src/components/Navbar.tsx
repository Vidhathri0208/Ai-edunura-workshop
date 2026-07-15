import React from 'react';
import { WORKSHOP_META } from '../data';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-6 md:py-8 border-b border-slate-200 relative z-20 bg-white/90 backdrop-blur-md sticky top-0">
      <a href="#" className="flex items-center group">
        <img src="https://edunura.com/images/edunura-font-02.png" alt="Edunura Logo" className="h-14 md:h-20" />
      </a>

      <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-medium">
        <a href="#hero" className="text-slate-900 hover:text-[#FF6B00] transition-colors opacity-100">Workshop</a>
        <a href="#curriculum" className="text-slate-900 hover:text-[#FF6B00] transition-colors opacity-60 hover:opacity-100">Curriculum</a>
        <a href="#deliverables" className="text-slate-900 hover:text-[#FF6B00] transition-colors opacity-60 hover:opacity-100">Deliverables</a>
        <a href="#mentor" className="text-slate-900 hover:text-[#FF6B00] transition-colors opacity-60 hover:opacity-100">Mentor</a>
        <a href="#faq" className="text-slate-900 hover:text-[#FF6B00] transition-colors opacity-60 hover:opacity-100">FAQ</a>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 border border-slate-200 rounded-full text-[10px] uppercase tracking-widest text-slate-600">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse"></span>
          <span>{WORKSHOP_META.spotsRemaining} Spots Left</span>
        </div>
        
        <button 
          onClick={onOpenBooking}
          className="px-5 py-2 md:px-6 md:py-2.5 bg-[#FF6B00] text-white border border-[#FF6B00] rounded-full text-[10px] md:text-xs uppercase font-bold tracking-widest hover:bg-[#FF6B00] hover:border-[#FF6B00] hover:text-white transition-all cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] hover:shadow-[0_0_25px_rgba(255,107,0,0.4)]"
        >
          {WORKSHOP_META.priceINR} Access
        </button>
      </div>
    </nav>
  );
};
