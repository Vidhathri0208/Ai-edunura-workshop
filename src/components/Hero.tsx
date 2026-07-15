import React from 'react';
import { WORKSHOP_META, CURRICULUM_PHASES } from '../data';
import { ArrowUpRight, Sparkles, Clock, Users, ShieldCheck } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="hero" className="flex-1 flex flex-col lg:flex-row px-6 md:px-12 border-b border-slate-200 relative">
      {/* Subtle ambient gradient orb behind title */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Left Column: Title & Main Copy */}
      <div className="w-full lg:w-3/5 pt-8 md:pt-12 flex flex-col justify-between pb-8 lg:pb-12 pr-0 lg:pr-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[10px] uppercase tracking-widest text-[#FF6B00] mb-6">
            <Sparkles className="w-3 h-3" />
            <span>Exclusive Live Workshop</span>
          </div>

          <h1 className="text-6xl sm:text-8xl xl:text-[120px] leading-[0.85] font-black uppercase tracking-tighter mb-8">
            {WORKSHOP_META.titleLine1} <br/>
            <span className="text-[#FF6B00] drop-shadow-[0_0_35px_rgba(255,107,0,0.25)]">
              {WORKSHOP_META.titleLine2}
            </span> <br/>
            {WORKSHOP_META.titleLine3}
          </h1>

          <p className="text-lg md:text-xl max-w-lg font-light text-slate-500 leading-relaxed mb-8">
            {WORKSHOP_META.tagline} Master high-end visual production without touching conventional design tools.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 mb-8">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FF6B00]" />
              <span>90-Minute Masterclass</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#FF6B00]" />
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 tracking-wide">
                  {50 - WORKSHOP_META.spotsRemaining} / 50 Creators Enrolled
                </span>
                <div className="w-40 h-1 bg-slate-200 rounded-full mt-1 overflow-hidden relative">
                  <div 
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF6B00]/50 to-[#FF6B00]" 
                    style={{ width: `${((50 - WORKSHOP_META.spotsRemaining) / 50) * 100}%` }} 
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF6B00]" />
              <span>Full Replay + Assets Included</span>
            </div>
          </div>
          
          <div className="mb-12">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6B00] font-bold block mb-4">
              Registration Closes In
            </span>
            <CountdownTimer />
          </div>
        </div>
        
        {/* Editorial Stats Row */}
        <div className="flex flex-wrap gap-8 md:gap-12 items-end pt-8 border-t border-slate-200">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2">Duration</span>
            <span className="text-4xl md:text-5xl font-light italic font-serif text-slate-900">
              {WORKSHOP_META.duration}
              <span className="text-sm not-italic ml-1.5 opacity-50 font-sans tracking-normal">{WORKSHOP_META.durationUnit}</span>
            </span>
          </div>
          
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-2">Capacity</span>
            <span className="text-4xl md:text-5xl font-light italic font-serif text-slate-900">
              {WORKSHOP_META.capacity}
              <span className="text-sm not-italic ml-1.5 opacity-50 font-sans tracking-normal">{WORKSHOP_META.capacityUnit}</span>
            </span>
          </div>

          <div className="ml-0 sm:ml-auto mt-4 sm:mt-0">
            <div 
              onClick={onOpenBooking}
              className="w-28 h-28 md:w-32 md:h-32 rounded-full border border-[#FF6B00]/30 flex items-center justify-center relative cursor-pointer group hover:border-[#FF6B00] transition-colors"
            >
              <div className="absolute inset-0 rounded-full border border-[#FF6B00] animate-ping opacity-20" />
              <div className="absolute inset-2 rounded-full bg-[#FF6B00]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-center">
                <span className="text-[#FF6B00] text-[10px] uppercase font-bold tracking-widest block group-hover:scale-105 transition-transform">
                  Live<br/>Access
                </span>
                <span className="text-[8px] uppercase tracking-wider text-slate-400 block mt-1">July 11th</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Visual & CTA */}
      <div className="w-full lg:w-2/5 flex flex-col border-t lg:border-t-0 lg:border-l border-slate-200 bg-slate-50">
        <div className="flex-1 flex flex-col p-6 md:p-12">
          {/* Top Session Date Callout */}
          <div className="flex justify-between items-start mb-10">
            <div className="text-6xl font-bold italic font-serif tracking-tighter text-slate-300">01</div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest text-[#FF6B00] font-bold mb-1">Date of Session</p>
              <p className="text-2xl md:text-3xl font-medium tracking-tight">{WORKSHOP_META.dateShort}</p>
              <p className="text-xs text-slate-500 mt-1">{WORKSHOP_META.time}</p>
            </div>
          </div>

          {/* Editorial Curriculum Preview Tree */}
          <div className="space-y-8 mb-10 my-auto">
            <div className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-medium">Core Curriculum Highlights</div>
            
            {CURRICULUM_PHASES.slice(0, 2).map((phase, idx) => (
              <div key={phase.id} className="flex gap-4 group">
                <div className={`w-1 transition-all duration-300 ${idx === 0 ? 'h-14 bg-[#FF6B00] shadow-[0_0_10px_rgba(255,107,0,0.5)]' : 'h-14 bg-slate-300 group-hover:bg-white/40'}`} />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono opacity-40">{phase.number}</span>
                    <h3 className={`text-xs uppercase font-bold tracking-widest mb-1 ${idx === 0 ? 'text-[#FF6B00]' : 'text-slate-900'}`}>
                      {phase.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-snug font-light">
                    {phase.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Investment CTA Box */}
          <div className="bg-slate-900 text-white p-8 rounded-tr-[40px] relative overflow-hidden shadow-2xl group">
            {/* Subtle corner badge */}
            <div className="absolute top-0 right-0 bg-[#FF6B00] text-white px-4 py-1 text-[9px] font-black uppercase tracking-widest rounded-bl-xl">
              90% Price Lock
            </div>

            <div className="flex justify-between items-end mb-6 pt-2">
              <div>
                <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Investment</p>
                <div className="flex items-baseline gap-3">
                  <p className="text-5xl md:text-6xl font-black tracking-tighter text-white">{WORKSHOP_META.priceINR}</p>
                  <span className="text-sm font-medium line-through opacity-40">{WORKSHOP_META.originalPriceINR}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-white tracking-wider">ONE TIME PAYMENT</p>
                <p className="text-[9px] opacity-50 tracking-widest mt-0.5">SECURE CHECKOUT</p>
              </div>
            </div>

            <button 
              onClick={onOpenBooking}
              className="w-full bg-white text-slate-900 py-4 rounded-full text-xs uppercase font-extrabold tracking-[0.2em] hover:bg-[#FF6B00] hover:text-white transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 shadow-lg hover:shadow-xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              <span className="relative z-10 flex items-center gap-2">
                Reserve My Spot ({WORKSHOP_META.priceINR})
                <ArrowUpRight className="w-4 h-4 animate-bounce" />
              </span>
            </button>

            <p className="text-[9px] text-center text-white/60 uppercase tracking-widest mt-4 font-mono">
              ⚡ Only {WORKSHOP_META.spotsRemaining} spots remaining at this launch tier
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
