import React from 'react';
import { STATISTICS } from '../data/portfolioData';
import { Award, Users, BookOpen, ShieldCheck, Building } from 'lucide-react';

const STAT_ICONS = [BookOpen, Users, ShieldCheck, Building, Award];

export const Statistics: React.FC = () => {
  return (
    <section className="py-12 bg-[#0E2A47] text-[#F8F7F3] border-y border-[#C8A04D]/40 shadow-xl relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#C8A04D_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {STATISTICS.map((stat, idx) => {
            const IconComp = STAT_ICONS[idx % STAT_ICONS.length];
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#081B30]/60 border border-[#C8A04D]/30 text-center hover:border-[#C8A04D] transition-all hover:-translate-y-1 group"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-[#C8A04D]/20 text-[#C8A04D] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <IconComp className="w-5 h-5" />
                </div>
                <p className="font-serif text-3xl sm:text-4xl font-extrabold text-[#C8A04D] tracking-tight">
                  {stat.value}{stat.suffix}
                </p>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-300 mt-1">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
