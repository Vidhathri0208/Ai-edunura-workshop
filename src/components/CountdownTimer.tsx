import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC = () => {
  const targetDate = new Date('2026-07-11T19:00:00+05:30'); // July 11th, 7:00 PM IST

  const calculateTimeLeft = (): TimeLeft => {
    const difference = +targetDate - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  if (!mounted) return null;

  return (
    <div className="flex items-center gap-4 sm:gap-6 text-slate-900">
      <div className="flex flex-col items-center">
        <span className="text-3xl sm:text-4xl font-black font-serif italic tracking-tighter">
          {String(timeLeft.days).padStart(2, '0')}
        </span>
        <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Days</span>
      </div>
      <span className="text-xl sm:text-2xl text-slate-300 font-light pb-4">:</span>
      <div className="flex flex-col items-center">
        <span className="text-3xl sm:text-4xl font-black font-serif italic tracking-tighter">
          {String(timeLeft.hours).padStart(2, '0')}
        </span>
        <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Hours</span>
      </div>
      <span className="text-xl sm:text-2xl text-slate-300 font-light pb-4">:</span>
      <div className="flex flex-col items-center">
        <span className="text-3xl sm:text-4xl font-black font-serif italic tracking-tighter">
          {String(timeLeft.minutes).padStart(2, '0')}
        </span>
        <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Mins</span>
      </div>
      <span className="text-xl sm:text-2xl text-slate-300 font-light pb-4">:</span>
      <div className="flex flex-col items-center">
        <span className="text-3xl sm:text-4xl font-black font-serif italic tracking-tighter text-[#FF6B00]">
          {String(timeLeft.seconds).padStart(2, '0')}
        </span>
        <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Secs</span>
      </div>
    </div>
  );
};
