import React, { useState } from 'react';
import { FAQ_LIST } from '../data';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 px-6 md:px-12 border-b border-slate-200 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
          <HelpCircle className="w-5 h-5 text-[#FF6B00]" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-mono">
            Got Questions? We Have Answers
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter text-slate-900 mb-12 text-center md:text-left">
          FREQUENTLY ASKED <span className="text-[#FF6B00] italic font-serif font-light">QUESTIONS</span>
        </h2>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-6 transition-colors duration-200">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex justify-between items-start gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold tracking-tight text-slate-800 group-hover:text-[#FF6B00] transition-colors pr-4">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'bg-[#FF6B00] text-white border-[#FF6B00] rotate-180' : 'text-slate-900 group-hover:border-[#FF6B00]'}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                
                {isOpen && (
                  <div className="mt-4 pr-12 text-sm sm:text-base text-slate-500 font-light leading-relaxed animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center bg-slate-50 border border-slate-200 p-8 rounded-2xl">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Still have a specific query?</p>
          <p className="text-sm font-light text-slate-700">
            Email our support desk at <a href="mailto:support@edunura.com" className="text-[#FF6B00] underline underline-offset-4 hover:text-slate-900 transition-colors">support@edunura.com</a> or join our WhatsApp community.
          </p>
        </div>
      </div>
    </section>
  );
};
