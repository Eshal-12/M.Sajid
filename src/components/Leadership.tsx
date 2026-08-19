import React from 'react';
import { LEADERSHIP_ROLES, LEADERSHIP_PILLARS } from '../data/portfolioData';
import { Building2, ShieldCheck, Award, BookOpen, Users, FileCheck, CheckCircle2, ChevronRight, Layers } from 'lucide-react';

const ROLE_ICONS: Record<string, any> = {
  Building2,
  Award,
  BookOpen,
  Users,
  ShieldCheck,
  FileCheck
};

export const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-20 bg-[#FFFFFF] dark:bg-[#091726] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors border-y border-[#C8A04D]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Governance & Executive Stewardship
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Administrative Leadership
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-gray-300 mt-2">
            Steering institutional policies, faculty development, examination integrity, and student welfare across major educational organizations.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Roles List Badges */}
        <div className="mb-12 p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-xs">
          <h3 className="font-serif text-lg font-bold text-[#0E2A47] dark:text-[#C8A04D] mb-3 text-center">
            Key Administrative Leadership Portfolio
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              'Principal',
              'Vice Principal',
              'Head of Department (HOD)',
              'Staff Coordinator',
              'Discipline Incharge',
              'Event Coordinator',
              'Academic Coordinator',
              'Examination Coordinator'
            ].map((title, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#FFFFFF] dark:bg-[#0E2A47] text-[#0E2A47] dark:text-[#F8F7F3] border border-[#C8A04D]/40 shadow-xs flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A04D]" />
                {title}
              </span>
            ))}
          </div>
        </div>

        {/* Core Administrative Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {LEADERSHIP_ROLES.map((role) => {
            const IconComp = ROLE_ICONS[role.iconName] || Building2;
            return (
              <div
                key={role.id}
                className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-xs hover:shadow-xl hover:border-[#C8A04D] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#0E2A47] text-[#C8A04D] flex items-center justify-center mb-4 group-hover:bg-[#C8A04D] group-hover:text-[#0E2A47] transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] mb-1">
                    {role.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C8A04D] mb-3">
                    {role.scope}
                  </p>
                  <p className="text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 leading-relaxed mb-4">
                    {role.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Key Governance Achievements
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80">
                    {role.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-1.5">
                        <ChevronRight className="w-3.5 h-3.5 text-[#C8A04D] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pillars of Leadership Section */}
        <div className="p-8 md:p-12 rounded-3xl bg-[#0E2A47] text-[#F8F7F3] border border-[#C8A04D]/40 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8A04D]/20 text-[#C8A04D] text-xs font-bold uppercase tracking-widest mb-2">
              <Layers className="w-4 h-4" /> Strategic Core
            </div>
            <h3 className="font-serif text-3xl font-bold text-[#F8F7F3]">
              Pillars of Institutional Stewardship
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 mt-2">
              Every leadership mandate is governed by five foundational pillars designed to elevate institutional credibility and faculty morale.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LEADERSHIP_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#081B30]/80 border border-[#C8A04D]/30 hover:border-[#C8A04D] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#C8A04D] text-[#0E2A47] font-serif font-bold flex items-center justify-center text-sm mb-3">
                  0{idx + 1}
                </div>
                <h4 className="font-serif text-lg font-bold text-[#C8A04D] mb-1 leading-snug">
                  {pillar.title}
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
