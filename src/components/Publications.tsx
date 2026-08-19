import React, { useState } from 'react';
import { PUBLICATIONS } from '../data/portfolioData';
import { Publication } from '../types';
import { BookOpen, ExternalLink, Copy, Check, Filter, Quote, FileText, Share2 } from 'lucide-react';

export const Publications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Research Paper', 'Article', 'Conference Presentation', 'Book Chapter', 'Journal Contribution'];

  const filteredPublications = activeTab === 'All'
    ? PUBLICATIONS
    : PUBLICATIONS.filter(p => p.type === activeTab);

  const handleCopyCitation = (pub: Publication) => {
    const citation = `${pub.authors.join(', ')} (${pub.year}). "${pub.title}." ${pub.journalOrVenue}.`;
    navigator.clipboard.writeText(citation);
    setCopiedId(pub.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="publications" className="py-20 bg-[#FFFFFF] dark:bg-[#091726] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors border-y border-[#C8A04D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Scholarly Outputs & Monographs
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Publications & Research
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-gray-300 mt-2">
            Peer-reviewed papers, book chapters, conference proceedings, and journal contributions.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === cat
                  ? 'bg-[#0E2A47] text-[#F8F7F3] border border-[#C8A04D] shadow-md'
                  : 'bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] border border-gray-200 dark:border-gray-800 hover:border-[#C8A04D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Publication Cards List */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {filteredPublications.map((pub) => (
            <div
              key={pub.id}
              className="p-6 md:p-8 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-xs hover:shadow-xl hover:border-[#C8A04D] transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#0E2A47] text-[#C8A04D]">
                    {pub.type}
                  </span>
                  <span className="text-xs font-bold text-[#C8A04D]">
                    {pub.year}
                  </span>
                </div>
                {pub.citations && (
                  <span className="text-xs text-gray-500 font-semibold flex items-center gap-1">
                    <Quote className="w-3.5 h-3.5 text-[#C8A04D]" /> {pub.citations} Citations
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] leading-snug">
                  {pub.title}
                </h3>
                <p className="text-xs font-semibold text-[#C8A04D] mt-1">
                  {pub.journalOrVenue}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Authors: {pub.authors.join(', ')}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#091726] border border-gray-200 dark:border-gray-800 text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 leading-relaxed italic">
                "{pub.abstract}"
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleCopyCitation(pub)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#091726] border border-gray-300 dark:border-gray-700 text-[#0E2A47] dark:text-[#C8A04D] hover:border-[#C8A04D] text-xs font-bold transition-all"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span className="text-green-600">Citation Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy APA Citation</span>
                      </>
                    )}
                  </button>
                </div>

                {pub.doiOrUrl && (
                  <a
                    href={pub.doiOrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#0E2A47] dark:text-[#C8A04D] hover:underline"
                  >
                    <span>Read Publication</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
