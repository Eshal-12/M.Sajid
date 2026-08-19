import React, { useState } from 'react';
import { TEACHING_EXPERIENCE } from '../data/portfolioData';
import { Building2, Calendar, MapPin, CheckCircle2, Filter, BookOpen } from 'lucide-react';

export const Experience: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('All');

  const filterCategories = ['All', 'University', 'College', 'Institute', 'Academy'];

  const filteredExperience = filterType === 'All'
    ? TEACHING_EXPERIENCE
    : TEACHING_EXPERIENCE.filter(exp => exp.type === filterType);

  return (
    <section id="experience" className="py-20 bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Academic Career & Appointments
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Teaching Experience
          </h2>
          <p className="text-sm sm:text-base text-[#6B7280] dark:text-gray-300 mt-2">
            Over fifteen years of dedicated instruction across universities, degree colleges, and specialized medical institutes.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <span className="text-xs font-semibold text-gray-500 flex items-center gap-1 mr-2">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterType === cat
                  ? 'bg-[#0E2A47] text-[#F8F7F3] border border-[#C8A04D] shadow-md'
                  : 'bg-[#FFFFFF] dark:bg-[#091726] text-[#1E1E1E] dark:text-[#F8F7F3] border border-gray-300 dark:border-gray-800 hover:border-[#C8A04D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-[#C8A04D]/40 ml-4 sm:ml-8 lg:ml-32 space-y-8">
          {filteredExperience.map((exp) => (
            <div key={exp.id} className="relative pl-6 sm:pl-8 group">
              
              {/* Timeline Bullet Dot */}
              <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-[#0E2A47] border-2 border-[#C8A04D] group-hover:scale-125 transition-transform flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C8A04D]" />
              </div>

              {/* Years Label on Left for Large Screens */}
              <div className="lg:absolute lg:-left-36 lg:top-1.5 lg:w-28 text-left lg:text-right mb-2 lg:mb-0">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#0E2A47] text-[#C8A04D] font-serif font-bold text-xs shadow-xs">
                  {exp.period}
                </span>
              </div>

              {/* Experience Card */}
              <div className="p-6 md:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/30 shadow-xs hover:shadow-xl hover:border-[#C8A04D] transition-all space-y-4">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 dark:border-gray-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D]">
                        {exp.type}
                      </span>
                      {exp.location && (
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {exp.location}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] mt-1">
                      {exp.institution}
                    </h3>
                    <p className="text-sm font-semibold text-[#C8A04D]">
                      {exp.position}
                    </p>
                  </div>

                  <div className="lg:hidden text-xs text-gray-500 font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#C8A04D]" /> {exp.period}
                  </div>
                </div>

                {/* Key Responsibilities */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    Key Academic & Teaching Responsibilities
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C8A04D] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subjects Taught Badges */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#C8A04D]" /> Courses & Disciplines Taught:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.subjects.map((sub, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 text-[#0E2A47] dark:text-[#F8F7F3]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
