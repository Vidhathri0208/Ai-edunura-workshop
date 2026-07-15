import React from 'react';
import { TESTIMONIALS } from '../data';
import { Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 border-b border-slate-200 bg-white overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-[#FF6B00]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6B00] font-bold block mb-3">
          Alumni Success
        </span>
        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-slate-900">
          THE <span className="text-slate-400 italic font-serif">VERDICT</span>
        </h2>
      </div>

      <div className="flex gap-6 px-6 md:px-12 pb-8 overflow-x-auto snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {TESTIMONIALS.map((t, idx) => (
          <div 
            key={t.id} 
            className="snap-center shrink-0 w-[300px] md:w-[400px] bg-slate-50 border border-slate-200 rounded-3xl p-8 hover:bg-slate-100 transition-colors relative"
          >
            <Quote className="w-8 h-8 text-[#FF6B00]/20 absolute top-8 right-8" />
            
            <p className="text-slate-700 font-light italic text-sm md:text-base leading-relaxed mb-8 relative z-10">
              {t.content}
            </p>

            <div className="flex items-center gap-4 mt-auto border-t border-slate-200 pt-6">
              <img 
                src={t.avatarUrl} 
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover border border-[#FF6B00]/30 grayscale"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-sm font-bold text-slate-900 tracking-wide">{t.name}</div>
                <div className="text-[10px] uppercase font-mono text-[#FF6B00] tracking-widest">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
        {/* Spacer for right edge padding in scroll */}
        <div className="shrink-0 w-6 md:w-12" />
      </div>
    </section>
  );
};
