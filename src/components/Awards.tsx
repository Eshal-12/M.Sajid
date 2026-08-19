import React, { useState } from 'react';
import { AWARDS } from '../data/portfolioData';
import { Award as AwardType } from '../types';
import { Award, ZoomIn, Calendar, ShieldCheck, Filter } from 'lucide-react';

interface AwardsProps {
  onSelectAward: (award: AwardType) => void;
}

export const Awards: React.FC<AwardsProps> = ({ onSelectAward }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Teaching', 'Leadership', 'Academic Excellence', 'Service'];

  const filteredAwards = selectedCategory === 'All'
    ? AWARDS
    : AWARDS.filter((a) => a.category === selectedCategory);

  return (
    <section id="awards" className="py-20 bg-[#FFFFFF] dark:bg-[#091726] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors border-y border-[#C8A04D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Recognition & Honors
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Academic Awards & Certificates
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-gray-300 mt-2">
            Formal honors conferred by top college groups, quality assurance bodies, and academic forums for instructional mastery.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <span className="text-xs font-semibold text-gray-500 flex items-center gap-1 mr-2">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0E2A47] text-[#F8F7F3] border border-[#C8A04D] shadow-md'
                  : 'bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] border border-gray-200 dark:border-gray-800 hover:border-[#C8A04D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Awards Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAwards.map((award) => (
            <div
              key={award.id}
              onClick={() => onSelectAward(award)}
              className="group cursor-pointer rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-xs hover:shadow-2xl hover:border-[#C8A04D] transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Image Preview Container */}
              <div className="relative h-52 bg-[#0E2A47] overflow-hidden">
                <img
                  src={award.image}
                  alt={award.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2A47] via-transparent to-transparent opacity-80" />

                {/* Hover Lightbox Indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#081B30]/60 backdrop-blur-xs">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#C8A04D] text-[#0E2A47] font-bold text-xs shadow-lg">
                    <ZoomIn className="w-4 h-4" />
                    <span>View Certificate Lightbox</span>
                  </div>
                </div>

                {/* Year Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0E2A47]/90 border border-[#C8A04D] text-[#C8A04D] font-serif font-bold text-xs shadow-md">
                  {award.year}
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-3 left-4 px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider bg-[#C8A04D]/20 text-[#C8A04D] border border-[#C8A04D]/40 backdrop-blur-md">
                  {award.category}
                </div>
              </div>

              {/* Text Info */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck className="w-4 h-4 text-[#C8A04D]" />
                    <span className="text-xs font-bold text-[#C8A04D] tracking-wide">
                      {award.organization}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] group-hover:text-[#C8A04D] transition-colors leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 leading-relaxed mt-2">
                    {award.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs font-bold text-[#0E2A47] dark:text-[#C8A04D]">
                  <span>Click to Inspect Record</span>
                  <ZoomIn className="w-4 h-4 text-[#C8A04D]" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
