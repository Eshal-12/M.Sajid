import React from 'react';
import { ADVISORY_BOARD } from '../data/portfolioData';
import { BookOpen, ExternalLink, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export const AdvisoryBoard: React.FC = () => {
  return (
    <section id="advisory-board" className="py-20 bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Peer Review & Academic Journal Governance
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Advisory Board Membership
          </h2>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Large Premium Card */}
        <div className="relative max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-[#0E2A47] via-[#091726] to-[#0E2A47] text-[#F8F7F3] p-8 md:p-12 border-2 border-[#C8A04D]/50 shadow-2xl overflow-hidden">
          
          {/* Subtle Background Badge Pattern */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#C8A04D]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
            
            <div className="space-y-4 max-w-2xl">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8A04D]/20 border border-[#C8A04D]/40 text-[#C8A04D] text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Scholarly Appointment</span>
              </div>

              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#F8F7F3] leading-tight">
                  {ADVISORY_BOARD.title}
                </h3>
                <p className="font-serif text-xl font-bold text-[#C8A04D] mt-1">
                  {ADVISORY_BOARD.journalName}
                </p>
                <p className="text-xs text-gray-300 italic mt-0.5">
                  {ADVISORY_BOARD.subtitle}
                </p>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed font-sans">
                {ADVISORY_BOARD.description}
              </p>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C8A04D]">
                  Advisory Responsibilities:
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {ADVISORY_BOARD.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C8A04D] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Action CTA Column */}
            <div className="w-full md:w-auto shrink-0 flex flex-col items-center gap-4 bg-[#081B30]/80 p-6 rounded-2xl border border-[#C8A04D]/30">
              <div className="w-16 h-16 rounded-2xl bg-[#0E2A47] border border-[#C8A04D] flex items-center justify-center text-[#C8A04D] shadow-lg">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="text-center">
                <span className="text-xs font-bold uppercase text-gray-300 block">
                  Official Journal Portal
                </span>
                <span className="text-[11px] text-[#C8A04D] block">
                  theindusauguries.org
                </span>
              </div>
              <a
                href={ADVISORY_BOARD.journalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C8A04D] hover:bg-[#B58D3A] text-[#0E2A47] font-bold text-sm transition-all duration-200 shadow-md group"
              >
                <span>Visit Journal</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
