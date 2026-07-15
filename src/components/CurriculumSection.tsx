import React, { useState } from 'react';
import { CURRICULUM_PHASES } from '../data';
import { ChevronRight, Zap, CheckCircle2 } from 'lucide-react';

interface CurriculumSectionProps {
  onOpenBooking: () => void;
}

export const CurriculumSection: React.FC<CurriculumSectionProps> = ({ onOpenBooking }) => {
  const [activePhase, setActivePhase] = useState<string>(CURRICULUM_PHASES[0].id);

  return (
    <section id="curriculum" className="py-20 px-6 md:px-12 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6B00] font-bold block mb-3">
              90-Minute Intensive Breakdown
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-slate-900">
              MASTER THE <span className="text-slate-400 italic font-serif">CURRICULUM</span>
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-sm font-light leading-relaxed">
            Every minute is optimized. No high-level theory fluff—pure live execution and production workflow demonstrations.
          </p>
        </div>

        {/* Editorial Split View for Curriculum */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border border-slate-200 rounded-3xl overflow-hidden bg-slate-50">
          {/* Phase List Tabs (Left 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 divide-y divide-slate-200">
            {CURRICULUM_PHASES.map((phase) => {
              const isActive = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  onClick={() => setActivePhase(phase.id)}
                  className={`p-8 text-left transition-all duration-300 flex items-start justify-between cursor-pointer group ${
                    isActive ? 'bg-slate-100 border-l-4 border-l-[#FF6B00]' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex gap-6 items-start">
                    <span className={`text-3xl font-serif italic ${isActive ? 'text-[#FF6B00]' : 'text-slate-300 group-hover:text-slate-400'}`}>
                      {phase.number}
                    </span>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] uppercase tracking-widest text-slate-400 font-mono">{phase.duration}</span>
                        {isActive && <span className="text-[9px] px-2 py-0.5 bg-[#FF6B00]/20 text-[#FF6B00] rounded-full uppercase tracking-wider font-bold">Active</span>}
                      </div>
                      <h3 className={`text-lg font-bold tracking-tight uppercase ${isActive ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-900'}`}>
                        {phase.title}: {phase.subtitle.split(':')[0]}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 mt-2 transition-transform duration-300 ${isActive ? 'text-[#FF6B00] translate-x-1' : 'text-slate-300'}`} />
                </button>
              );
            })}
          </div>

          {/* Active Phase Details View (Right 7 Cols) */}
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between">
            {(() => {
              const phase = CURRICULUM_PHASES.find((p) => p.id === activePhase) || CURRICULUM_PHASES[0];
              return (
                <div>
                  <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-200">
                    <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#FF6B00]">
                      Module {phase.number} • {phase.duration}
                    </span>
                    <span className="text-xs text-slate-400 uppercase tracking-widest">Live Stream Demo</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-slate-900 mb-4">
                    {phase.subtitle}
                  </h3>

                  <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed mb-8">
                    {phase.description}
                  </p>

                  <div className="mb-10">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 block mb-4 font-mono">
                      Software & Diffusion Models Deployed:
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {phase.tools.map((tool, i) => (
                        <span key={i} className="px-3.5 py-1.5 bg-slate-100 border border-slate-200 rounded-full text-xs text-slate-800 flex items-center gap-2">
                          <Zap className="w-3 h-3 text-[#FF6B00]" />
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-100 border border-slate-200 p-6 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" />
                      <span>Includes live demonstrations and practical implementation</span>
                    </div>
                    <button
                      onClick={onOpenBooking}
                      className="px-6 py-2.5 bg-[#FF6B00] text-white text-xs uppercase font-bold tracking-widest rounded-full hover:bg-slate-900 hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      Unlock Phase {phase.number}
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};
