import React from 'react';
import { TEACHING_PHILOSOPHY_QUOTE } from '../data/portfolioData';
import { Quote, Sparkles, Compass, HeartHandshake, Shield, BookOpen } from 'lucide-react';

const PRINCIPLE_ICONS = [Compass, HeartHandshake, Shield, BookOpen];

export const TeachingPhilosophy: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 bg-[#0E2A47] text-[#F8F7F3] relative overflow-hidden shadow-2xl">
      {/* Background Subtle Watermark */}
      <div className="absolute inset-0 bg-[radial-gradient(#C8A04D_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A04D]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Quote Hero Banner */}
        <div className="text-center max-w-4xl mx-auto space-y-6 mb-16">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#C8A04D]/20 border border-[#C8A04D]/40 text-[#C8A04D] flex items-center justify-center">
            <Quote className="w-8 h-8" />
          </div>

          <blockquote className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#F8F7F3] leading-tight tracking-tight italic">
            "{TEACHING_PHILOSOPHY_QUOTE.quote}"
          </blockquote>

          <div>
            <p className="font-serif text-xl sm:text-2xl font-bold text-[#C8A04D]">
              — {TEACHING_PHILOSOPHY_QUOTE.author}
            </p>
            <p className="text-xs uppercase tracking-widest text-gray-300 mt-1">
              {TEACHING_PHILOSOPHY_QUOTE.subtitle}
            </p>
          </div>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEACHING_PHILOSOPHY_QUOTE.principles.map((prin, idx) => {
            const IconComp = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#081B30]/80 border border-[#C8A04D]/30 hover:border-[#C8A04D] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#C8A04D] text-[#0E2A47] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#C8A04D] mb-2">
                    {prin.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {prin.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
