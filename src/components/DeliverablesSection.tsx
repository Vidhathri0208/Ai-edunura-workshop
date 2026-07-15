import React from 'react';
import { WORKSHOP_FEATURES, WORKSHOP_META } from '../data';
import { Camera, Film, Layers, DownloadCloud, Sparkles } from 'lucide-react';

interface DeliverablesSectionProps {
  onOpenBooking: () => void;
}

export const DeliverablesSection: React.FC<DeliverablesSectionProps> = ({ onOpenBooking }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Camera': return <Camera className="w-6 h-6 text-[#FF6B00]" />;
      case 'Film': return <Film className="w-6 h-6 text-[#FF6B00]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-[#FF6B00]" />;
      default: return <DownloadCloud className="w-6 h-6 text-[#FF6B00]" />;
    }
  };

  return (
    <section id="deliverables" className="py-20 px-6 md:px-12 border-b border-slate-200 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 block mb-3">
            What You Receive With Your Access Pass
          </span>
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-slate-900 mb-6">
            THE PRODUCTION <span className="text-[#FF6B00]">ARSENAL</span>
          </h2>
          <p className="text-base text-slate-500 font-light leading-relaxed">
            We don't just teach you how to prompt. We give you our proprietary internal production files so you can deploy agency-grade campaigns the next morning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {WORKSHOP_FEATURES.map((feat, idx) => (
            <div 
              key={feat.id}
              className="p-8 md:p-10 border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-all duration-300 rounded-3xl relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center group-hover:border-[#FF6B00]/50 transition-colors">
                    {getIcon(feat.iconName)}
                  </div>
                  <span className="text-xs font-mono opacity-30">0{idx + 1}</span>
                </div>

                <span className="text-[10px] uppercase tracking-widest text-[#FF6B00] font-medium block mb-1">
                  {feat.category}
                </span>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 mb-3">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-500 font-light leading-relaxed mb-6">
                  {feat.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 group-hover:text-slate-600 transition-colors">
                <span>Included in {WORKSHOP_META.priceINR} Launch Pass</span>
                <Sparkles className="w-3.5 h-3.5 text-[#FF6B00] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* Big Editorial CTA Banner */}
        <div className="border border-slate-300 bg-slate-50 p-8 md:p-14 rounded-3xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#FF6B00]/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6B00] font-bold block mb-2">
              Limited Capacity Launch Tier
            </span>
            <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-900 mb-4">
              SECURE YOUR SPOT FOR <span className="text-[#FF6B00]">{WORKSHOP_META.priceINR}</span>
            </h3>
            <p className="text-sm text-slate-500 font-light">
              Session takes place live on <strong className="text-slate-900">{WORKSHOP_META.date}</strong>. Price increases to ₹4,999 after the first 50 seats are locked.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto shrink-0">
            <button
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-5 bg-[#FF6B00] text-white text-xs uppercase font-extrabold tracking-[0.2em] rounded-full hover:bg-slate-900 hover:text-white transition-all cursor-pointer shadow-[0_0_30px_rgba(255,107,0,0.3)] hover:shadow-[0_0_40px_rgba(255,107,0,0.4)] text-center"
            >
              Claim My ₹499 Ticket Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
