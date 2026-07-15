import React from 'react';
import { MENTOR_INFO } from '../data';
import { Award, Star } from 'lucide-react';

export const MentorSection: React.FC = () => {
  return (
    <section id="mentor" className="py-20 px-6 md:px-12 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left bio */}
          <div className="lg:col-span-7">
            <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 block mb-3">
              Learn From An Industry Pioneer
            </span>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-slate-900 mb-6 leading-none">
              MEET YOUR <br/>
              <span className="text-[#FF6B00] italic font-serif font-light">MASTER MENTOR</span>
            </h2>

            <div className="mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900">{MENTOR_INFO.name}</h3>
              <p className="text-xs uppercase tracking-widest text-[#FF6B00] font-mono mt-1">{MENTOR_INFO.role}</p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed mb-8">
              {MENTOR_INFO.bio}
            </p>

            <div className="space-y-4 pt-6 border-t border-slate-200">
              <div className="text-[10px] uppercase tracking-widest text-slate-400 font-mono mb-2">Track Record:</div>
              {MENTOR_INFO.credentials.map((cred, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FF6B00]/10 border border-[#FF6B00]/30 flex items-center justify-center">
                    <Award className="w-3 h-3 text-[#FF6B00]" />
                  </div>
                  <span className="text-sm text-slate-800 font-medium tracking-wide">{cred}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right editorial portrait visual card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-2 bg-gradient-to-r from-[#FF6B00]/20 to-transparent rounded-[40px] blur-xl opacity-50 -z-10" />
              
              <div className="border border-slate-200 rounded-[36px] overflow-hidden bg-slate-100 relative">
                <img 
                  src={MENTOR_INFO.avatarUrl} 
                  alt={MENTOR_INFO.name} 
                  className="w-full h-[450px] object-cover grayscale contrast-125 filter group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-100 via-transparent to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md border border-slate-300 rounded-full text-[10px] uppercase tracking-widest text-[#FF6B00] mb-2">
                    <Star className="w-3 h-3 fill-[#FF6B00]" />
                    <span>Top Rated Instructor</span>
                  </div>
                  <p className="text-xs text-slate-600 font-light leading-snug">
                    "AI doesn't replace designers. Designers who master generative AI will replace those who don't."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
