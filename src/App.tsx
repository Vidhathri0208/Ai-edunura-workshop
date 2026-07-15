/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { CurriculumSection } from './components/CurriculumSection';
import { DeliverablesSection } from './components/DeliverablesSection';
import { MentorSection } from './components/MentorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ValueComparison } from './components/ValueComparison';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingCTA } from './components/FloatingCTA';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => setIsBookingOpen(true);
  const handleCloseBooking = () => setIsBookingOpen(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if mouse leaves from the top of the viewport
      if (e.clientY <= 0) {
        if (!isBookingOpen) {
          const hasTriggered = sessionStorage.getItem('exitIntentTriggered');
          if (!hasTriggered) {
            handleOpenBooking();
            sessionStorage.setItem('exitIntentTriggered', 'true');
          }
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isBookingOpen]);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-[#FF6B00] selection:text-white">
      {/* Top sticky navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main hero showcase */}
      <main className="flex-1 flex flex-col">
        <Hero onOpenBooking={handleOpenBooking} />
        
        {/* Animated Marquee Decor */}
        <Marquee />

        {/* Interactive 90-Min Curriculum breakdown */}
        <CurriculumSection onOpenBooking={handleOpenBooking} />

        {/* Agency Assets & Deliverables section */}
        <DeliverablesSection onOpenBooking={handleOpenBooking} />

        {/* Master Mentor Profile */}
        <MentorSection />

        {/* Alumni Testimonials */}
        <TestimonialsSection />

        {/* Value Comparison before FAQ */}
        <ValueComparison />

        {/* FAQ section */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Floating CTA */}
      <FloatingCTA onOpenBooking={handleOpenBooking} />

      {/* Interactive Reservation & Digital Pass Generation Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={handleCloseBooking} />
    </div>
  );
}

