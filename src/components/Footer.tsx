import React from 'react';
import { WORKSHOP_META } from '../data';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-slate-50 text-slate-900 border-t border-slate-200 px-6 md:px-12 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-200">
          
          <div className="lg:col-span-4 space-y-6">
            <img src="https://edunura.com/images/edunura-font-02.png" alt="Edunura Logo" className="h-20 md:h-28" />
            <p className="text-sm font-light text-slate-500 max-w-sm leading-relaxed">
              Empowering the next generation of visual architects through high-speed AI graphic and video workflows.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-[#FF6B00]">
              <span>JULY 11TH SESSION</span>
              <span>•</span>
              <span>₹499 SPECIAL LAUNCH</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="text-[10px] uppercase font-mono tracking-[0.2em] text-slate-400">Navigation</div>
            <ul className="space-y-2.5 text-sm font-light text-slate-700">
              <li><a href="#hero" className="hover:text-[#FF6B00] transition-colors">Workshop Overview</a></li>
              <li><a href="#curriculum" className="hover:text-[#FF6B00] transition-colors">90-Min Curriculum</a></li>
              <li><a href="#deliverables" className="hover:text-[#FF6B00] transition-colors">Prompt Vault & Assets</a></li>
              <li><a href="#mentor" className="hover:text-[#FF6B00] transition-colors">Instructor Profile</a></li>
              <li><a href="#faq" className="hover:text-[#FF6B00] transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="text-[10px] uppercase font-mono tracking-[0.2em] text-slate-400">Bring a Colleague</div>
            <p className="text-xs text-slate-500 font-light">Know a creator who needs this? Invite them to the WhatsApp community.</p>
            <button
              onClick={() => {
                navigator.clipboard.writeText("Hey! I just secured my spot for the Edunura AI Design Mastery workshop. You should join me before seats run out: https://edunura.com");
                alert("Referral message copied to clipboard!");
              }}
              className="w-full py-3 bg-white text-slate-900 text-xs uppercase font-bold tracking-widest rounded-full hover:bg-slate-100 transition-colors cursor-pointer border border-slate-200"
            >
              Copy Invite Message
            </button>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <div className="text-[10px] uppercase font-mono tracking-[0.2em] text-slate-400">Ready To Execute?</div>
            <p className="text-xs text-slate-500 font-light">Join 50 exclusive creators on July 11th.</p>
            <button
              onClick={onOpenBooking}
              className="w-full py-3 bg-slate-900 text-white text-xs uppercase font-bold tracking-widest rounded-full hover:bg-[#FF6B00] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Reserve Seat ({WORKSHOP_META.priceINR})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase font-mono text-slate-400 tracking-widest">
          <div>© {new Date().getFullYear()} EDUNURA TECHNOLOGIES INC. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
