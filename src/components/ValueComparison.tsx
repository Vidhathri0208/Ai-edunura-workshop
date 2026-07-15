import React from 'react';
import { WORKSHOP_META } from '../data';

export const ValueComparison: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 border-b border-slate-200 bg-slate-50 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF6B00] font-bold block mb-3">
            Real World Value
          </span>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter text-slate-900">
            THE RETURN ON <span className="italic font-serif font-light text-slate-400">INVESTMENT</span>
          </h2>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl">
          <div className="grid grid-cols-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 bg-slate-50">
            <div className="p-4 md:p-6 col-span-1">What You Get</div>
            <div className="p-4 md:p-6 col-span-1 text-center border-l border-slate-200">Typical Cost</div>
            <div className="p-4 md:p-6 col-span-1 text-center bg-[#FF6B00] text-white border-l border-[#FF6B00]">With Edunura</div>
          </div>
          
          <div className="divide-y divide-slate-100 text-sm md:text-base">
            <div className="grid grid-cols-3 items-center">
              <div className="p-4 md:p-6 col-span-1 font-medium text-slate-900">Advanced Prompting Workshop (Live)</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-slate-400 line-through">₹5,000+</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-[#FF6B00] font-bold">Included</div>
            </div>
            <div className="grid grid-cols-3 items-center bg-slate-50/50">
              <div className="p-4 md:p-6 col-span-1 font-medium text-slate-900">1-on-1 AI Mentor Consultation (30 Min)</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-slate-400 line-through">₹5,000+</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-[#FF6B00] font-bold">Included</div>
            </div>
            <div className="grid grid-cols-3 items-center">
              <div className="p-4 md:p-6 col-span-1 font-medium text-slate-900">Exclusive WhatsApp Community Access</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-slate-400 line-through">₹2,000+</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-[#FF6B00] font-bold">Included</div>
            </div>
            <div className="grid grid-cols-3 items-center bg-slate-50/50">
              <div className="p-4 md:p-6 col-span-1 font-medium text-slate-900">Lifetime Recording & Resources Access</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-slate-400 line-through">₹3,000+</div>
              <div className="p-4 md:p-6 col-span-1 text-center text-[#FF6B00] font-bold">Included</div>
            </div>
            
            <div className="grid grid-cols-3 items-center bg-slate-900 text-white">
              <div className="p-4 md:p-6 col-span-1 font-bold">Total Real World Value</div>
              <div className="p-4 md:p-6 col-span-1 text-center font-bold text-slate-400 line-through">₹15,000+</div>
              <div className="p-4 md:p-6 col-span-1 text-center font-black text-2xl md:text-3xl text-[#FF6B00]">{WORKSHOP_META.priceINR}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
