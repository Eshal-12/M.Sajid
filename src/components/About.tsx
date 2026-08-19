import React, { useState } from 'react';
import { GraduationCap, MapPin, BookOpen, Feather, Brain, History, Lightbulb, Compass } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bio' | 'education' | 'interests'>('bio');

  const INTERESTS_CARDS = [
    {
      title: 'Teaching Philosophy',
      icon: Compass,
      desc: 'Grounding pedagogy in active Socratic dialogue, encouraging students to question assumptions and cultivate intellectual self-reliance.'
    },
    {
      title: 'Literary Interests',
      icon: BookOpen,
      desc: 'Specializing in Postcolonial Literature, Victorian Prose, Subcontinental Modernism, and Classical Hermeneutics.'
    },
    {
      title: 'Psychology',
      icon: Brain,
      desc: 'Applying cognitive-behavioral insights and developmental psychology to enhance student resilience and classroom engagement.'
    },
    {
      title: 'History & Heritage',
      icon: History,
      desc: 'Exploring intellectual historiography, subcontinental cultural evolution, and manuscript archives.'
    },
    {
      title: 'Poetics & Poetry',
      icon: Feather,
      desc: 'Analyzing classical meters, mystical Sufi metaphors, and modern free-verse expression across cultures.'
    },
    {
      title: 'Creative Writing',
      icon: Lightbulb,
      desc: 'Mentoring scholars in persuasive essays, narrative voice, rhetorical composition, and academic publication.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FFFFFF] dark:bg-[#091726] text-[#1E1E1E] dark:text-[#F8F7F3] border-y border-[#C8A04D]/20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Academic Profile & Origin
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            About Muhammad Sajid
          </h2>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-inner">
            <button
              onClick={() => setActiveTab('bio')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'bio'
                  ? 'bg-[#0E2A47] text-[#F8F7F3] shadow-md'
                  : 'text-[#6B7280] dark:text-gray-300 hover:text-[#0E2A47] dark:hover:text-[#C8A04D]'
              }`}
            >
              Biography & Origin
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'education'
                  ? 'bg-[#0E2A47] text-[#F8F7F3] shadow-md'
                  : 'text-[#6B7280] dark:text-gray-300 hover:text-[#0E2A47] dark:hover:text-[#C8A04D]'
              }`}
            >
              Educational Pedigree
            </button>
            <button
              onClick={() => setActiveTab('interests')}
              className={`px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'interests'
                  ? 'bg-[#0E2A47] text-[#F8F7F3] shadow-md'
                  : 'text-[#6B7280] dark:text-gray-300 hover:text-[#0E2A47] dark:hover:text-[#C8A04D]'
              }`}
            >
              Scholarly Focus & Interests
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'bio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-lightbox">
            
            {/* Bio Text Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 md:p-8 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-sm space-y-4">
                <h3 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#C8A04D]">
                  Dedicated Educator & Literary Researcher
                </h3>
                <p className="text-base text-[#1E1E1E]/85 dark:text-[#F8F7F3]/85 leading-relaxed">
                  {PERSONAL_INFO.fullBio}
                </p>
                
                {/* Origin Callout */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#0E2A47] text-[#C8A04D]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280] dark:text-gray-400 block">
                      Academic Roots & Origin
                    </span>
                    <span className="font-serif text-base font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                      {PERSONAL_INFO.origin}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Highlights Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-6 rounded-2xl bg-[#0E2A47] text-[#F8F7F3] border border-[#C8A04D]/40 shadow-xl space-y-4">
                <h4 className="font-serif text-xl font-bold text-[#C8A04D] border-b border-[#C8A04D]/30 pb-2">
                  Academic Pillars
                </h4>
                <ul className="space-y-3 text-xs md:text-sm">
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#C8A04D] mt-1.5 shrink-0" />
                    <span><strong>15+ Years</strong> of Higher Education Teaching</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#C8A04D] mt-1.5 shrink-0" />
                    <span><strong>Senior Leadership:</strong> Principal, Vice Principal & HOD</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#C8A04D] mt-1.5 shrink-0" />
                    <span><strong>Advisory Member:</strong> <i>The Indus Auguries Journal</i></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#C8A04D] mt-1.5 shrink-0" />
                    <span><strong>6+ Regional Awards</strong> for Educational Quality</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        )}

        {activeTab === 'education' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-lightbox">
            {PERSONAL_INFO.education.map((edu, idx) => (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-4 hover:border-[#C8A04D] transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#C8A04D]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C8A04D]">
                      Degree & Qualification
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Specialized focus: {edu.focus}
                  </p>
                </div>
                <div className="shrink-0">
                  <span className="px-4 py-2 rounded-xl bg-[#0E2A47] text-[#C8A04D] font-serif font-bold text-base shadow-sm inline-block">
                    {edu.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'interests' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-lightbox">
            {INTERESTS_CARDS.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 shadow-xs hover:shadow-lg hover:border-[#C8A04D] transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0E2A47] text-[#C8A04D] flex items-center justify-center mb-4 group-hover:bg-[#C8A04D] group-hover:text-[#0E2A47] transition-colors">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
