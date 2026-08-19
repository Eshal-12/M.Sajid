import React, { useState } from 'react';
import { RESEARCH_INTERESTS } from '../data/portfolioData';
import { ResearchInterest } from '../types';
import { BookMarked, Brain, Compass, Feather, History, Lightbulb, UserCheck, Languages, X, ChevronRight, Sparkles } from 'lucide-react';

const INTEREST_ICONS: Record<string, any> = {
  BookMarked,
  Brain,
  Compass,
  Feather,
  History,
  Lightbulb,
  UserCheck,
  Languages
};

export const ResearchInterests: React.FC = () => {
  const [selectedInterest, setSelectedInterest] = useState<ResearchInterest | null>(null);

  return (
    <section id="research" className="py-20 bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Scholarly Inquiries & Domains
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Research Interests
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-gray-300 mt-2">
            Interdisciplinary scholarship bridging literary criticism, cognitive psychology, postcolonial selfhood, and educational pedagogy.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Interests Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESEARCH_INTERESTS.map((interest) => {
            const IconComp = INTEREST_ICONS[interest.iconName] || BookMarked;
            return (
              <div
                key={interest.id}
                onClick={() => setSelectedInterest(interest)}
                className="group cursor-pointer p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/30 shadow-xs hover:shadow-xl hover:border-[#C8A04D] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#0E2A47] text-[#C8A04D] flex items-center justify-center mb-4 group-hover:bg-[#C8A04D] group-hover:text-[#0E2A47] transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] group-hover:text-[#C8A04D] transition-colors mb-2">
                    {interest.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 leading-relaxed">
                    {interest.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-bold text-[#C8A04D]">
                  <span>Explore Key Topics</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Research Domain Modal */}
        {selectedInterest && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081B30]/80 backdrop-blur-md p-4 animate-lightbox"
            onClick={() => setSelectedInterest(null)}
          >
            <div 
              className="relative w-full max-w-xl bg-[#FFFFFF] dark:bg-[#0E2A47] text-[#1E1E1E] dark:text-[#F8F7F3] rounded-2xl shadow-2xl border border-[#C8A04D]/50 p-6 sm:p-8 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedInterest(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#0E2A47] text-[#F8F7F3] hover:bg-[#C8A04D] hover:text-[#0E2A47] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#C8A04D]/20 text-[#C8A04D] border border-[#C8A04D]/40">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C8A04D]">
                    Scholarly Domain Detail
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                    {selectedInterest.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#1E1E1E]/85 dark:text-[#F8F7F3]/85 leading-relaxed mb-6">
                {selectedInterest.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D]">
                  Core Specializations & Sub-fields:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedInterest.keyTopics.map((topic, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F8F7F3] dark:bg-[#081B30] text-[#0E2A47] dark:text-[#F8F7F3] border border-[#C8A04D]/30"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-200 dark:border-gray-800 flex justify-end">
                <button
                  onClick={() => setSelectedInterest(null)}
                  className="px-5 py-2 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] text-xs font-bold transition-all shadow-sm"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
