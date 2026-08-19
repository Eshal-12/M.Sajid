import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Quote, ChevronLeft, ChevronRight, User, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-[#FFFFFF] dark:bg-[#091726] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors border-y border-[#C8A04D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Peer & Mentorship Endorsements
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Testimonials & Reflections
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-gray-300 mt-2">
            Praise from university deans, college principals, colleagues, and former literature scholars.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel / Featured Card */}
        <div className="max-w-4xl mx-auto relative">
          <div className="p-8 md:p-12 rounded-3xl bg-[#F8F7F3] dark:bg-[#081B30] border-2 border-[#C8A04D]/40 shadow-xl space-y-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-[#C8A04D]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#C8A04D]" />
                ))}
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#0E2A47] text-[#C8A04D]">
                {current.category}
              </span>
            </div>

            <p className="font-serif text-xl sm:text-2xl md:text-3xl text-[#0E2A47] dark:text-[#F8F7F3] leading-relaxed italic">
              "{current.quote}"
            </p>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0E2A47] border border-[#C8A04D] flex items-center justify-center text-[#C8A04D] font-bold text-lg">
                {current.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                  {current.name}
                </h3>
                <p className="text-xs font-semibold text-[#C8A04D]">
                  {current.role} — <span className="text-gray-600 dark:text-gray-400">{current.organization}</span>
                </p>
              </div>
            </div>

            {/* Carousel Navigation Buttons */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-xl bg-[#0E2A47] text-[#F8F7F3] hover:bg-[#C8A04D] hover:text-[#0E2A47] transition-colors shadow-md"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-xl bg-[#0E2A47] text-[#F8F7F3] hover:bg-[#C8A04D] hover:text-[#0E2A47] transition-colors shadow-md"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  currentIndex === idx ? 'w-8 bg-[#0E2A47] dark:bg-[#C8A04D]' : 'w-2.5 bg-gray-300 dark:bg-gray-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
