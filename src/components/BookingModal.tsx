import React, { useState } from 'react';
import { WORKSHOP_META } from '../data';
import { BookingFormData, TicketPass } from '../types';
import { X, ShieldCheck, Zap, QrCode, CheckCircle2, Lock, ArrowRight, Download } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    email: '',
    phone: '',
    experienceLevel: 'intermediate',
    profession: '',
  });
  const [ticket, setTicket] = useState<TicketPass | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) return;

    setStep('processing');
    
    // Simulate instantaneous high-speed payment confirmation
    setTimeout(() => {
      const generatedTicket: TicketPass = {
        passId: `EDU-${Math.floor(100000 + Math.random() * 900000)}`,
        attendeeName: formData.fullName,
        email: formData.email,
        workshopDate: WORKSHOP_META.date,
        sessionTime: '7:00 PM IST (90 MIN)',
        pricePaid: WORKSHOP_META.priceINR,
        qrCodeSeed: Math.random().toString(36).substring(7).toUpperCase(),
      };
      setTicket(generatedTicket);
      setStep('success');
    }, 1500);
  };

  const resetAndClose = () => {
    setStep('form');
    setTicket(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-50 border border-slate-300 rounded-3xl overflow-hidden shadow-2xl text-slate-900 my-8">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-ping" />
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B00]">
              {step === 'success' ? 'Access Granted' : 'Launch Tier Reservation'}
            </span>
          </div>
          <button 
            onClick={resetAndClose}
            className="text-slate-400 hover:text-slate-900 transition-colors cursor-pointer p-1 rounded-full hover:bg-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-8 sm:p-10">
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2">
                  SECURE YOUR <span className="text-[#FF6B00]">₹499 SEAT</span>
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Complete your registration below. You will receive immediate live stream coordinates and your unique Edunura NFT/QR Pass.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-[#FF6B00] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1.5">
                    Email Address (For Replay & Prompt Vault) *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul@studio.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-[#FF6B00] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1.5">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-[#FF6B00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1.5">
                      Current Role / Profession
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. UI Designer / Founder"
                      value={formData.profession}
                      onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                      className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-[#FF6B00] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-slate-500 block mb-1.5">
                    Experience with Generative AI
                  </label>
                  <select
                    value={formData.experienceLevel}
                    onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value as any })}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-[#FF6B00] transition-colors"
                  >
                    <option value="beginner">Beginner (Curious about AI)</option>
                    <option value="intermediate">Intermediate (Use Midjourney/ChatGPT occasionally)</option>
                    <option value="advanced">Advanced (Daily AI user wanting pro pipelines)</option>
                    <option value="agency_owner">Agency Owner / Director</option>
                  </select>
                </div>
              </div>

              {/* Order Summary Summary Box */}
              <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#FF6B00]/10 rounded-xl text-[#FF6B00]">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">90-Min Masterclass + Session Resources</div>
                    <div className="text-[10px] text-slate-400">July 11th • Full Replay Included</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-black text-[#FF6B00]">{WORKSHOP_META.priceINR}</div>
                  <div className="text-[9px] line-through text-slate-400">{WORKSHOP_META.originalPriceINR}</div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#FF6B00] text-white font-extrabold uppercase text-xs tracking-[0.2em] rounded-full hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(255,107,0,0.3)] cursor-pointer flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Proceed To Instant UPI / Card Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-slate-400 font-mono">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FF6B00]" />
                  256-Bit SSL Encrypted
                </span>
                <span>•</span>
                <span>Instant Calendar & WhatsApp Access</span>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="py-16 text-center space-y-6">
              <div className="w-20 h-20 mx-auto rounded-full border-4 border-[#FF6B00]/20 border-t-[#FF6B00] animate-spin" />
              <div>
                <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Authenticating Reservation...</h3>
                <p className="text-xs text-slate-500 mt-1 font-mono">Allocating seat #{50 - WORKSHOP_META.spotsRemaining + 1} of 50</p>
              </div>
            </div>
          )}

          {step === 'success' && ticket && (
            <div className="space-y-8 animate-fadeIn text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FF6B00]/20 border border-[#FF6B00] rounded-full text-xs text-[#FF6B00] font-bold tracking-widest uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>Registration Confirmed</span>
              </div>

              <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">YOU ARE IN, {ticket.attendeeName.split(' ')[0]}!</h3>
                <p className="text-xs text-slate-500 mt-1">A confirmation email with calendar links has been sent to <strong className="text-slate-900">{ticket.email}</strong>.</p>
              </div>

              {/* Digital Access Pass Card */}
              <div className="bg-gradient-to-br from-[#181818] to-[#0A0A0A] border-2 border-[#FF6B00]/40 rounded-3xl p-6 text-left relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B00]/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex justify-between items-start border-b border-slate-200 pb-4 mb-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-slate-400 block">Digital Access Pass</span>
                    <span className="text-xl font-black tracking-tighter text-slate-900">EDUNURA<span className="text-[#FF6B00]">.</span> WORKSHOP</span>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 bg-[#FF6B00] text-white font-black rounded">
                    {ticket.passId}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-xs">
                  <div>
                    <span className="text-[9px] uppercase font-mono text-slate-400 block">Date</span>
                    <span className="font-bold text-slate-900">{ticket.workshopDate}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono text-slate-400 block">Time</span>
                    <span className="font-bold text-[#FF6B00]">{ticket.sessionTime}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono text-slate-400 block">Attendee</span>
                    <span className="font-bold text-slate-900 truncate block">{ticket.attendeeName}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono text-slate-400 block">Status</span>
                    <span className="font-bold text-[#FF6B00] uppercase tracking-wider">VIP GUARANTEED</span>
                  </div>
                </div>

                <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <QrCode className="w-12 h-12 text-[#FF6B00]" />
                    <div>
                      <div className="text-[10px] font-mono text-slate-700">HASH: {ticket.qrCodeSeed}-90M</div>
                      <div className="text-[9px] text-slate-400">Scan at entrance stream lobby</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => alert("Pass saved to your downloads!")}
                    className="p-2.5 bg-slate-200 hover:bg-slate-300 rounded-xl text-slate-900 transition-colors cursor-pointer"
                    title="Download Pass"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://calendar.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3.5 bg-[#FF6B00] text-white font-bold uppercase text-xs tracking-widest rounded-full hover:bg-slate-900 hover:text-white transition-colors block text-center"
                >
                  Add To Google Calendar
                </a>
                <button
                  onClick={resetAndClose}
                  className="px-6 py-3.5 bg-slate-200 text-slate-900 font-bold uppercase text-xs tracking-widest rounded-full hover:bg-slate-300 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
