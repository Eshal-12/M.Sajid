import React, { useState } from 'react';
import { BookOpen, GraduationCap, Clock, Award, Layers, CheckCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const Courses: React.FC = () => {
  const [expandedCourse, setExpandedCourse] = useState<string | null>('crs-1');

  const courseList = [
    {
      id: 'crs-1',
      code: 'ENG-501',
      title: 'Postcolonial Literature & Subcontinental Discourse',
      level: 'Postgraduate / M.A.',
      institution: 'University & Degree College Level',
      duration: 'Full Semester (16 Weeks)',
      overview: 'A critical interrogation of power dynamics, linguistic resistance, and cultural identity in South Asian, African, and Caribbean postcolonial literature.',
      coreTexts: [
        'Edward Said — Orientalism (Selected Chapters)',
        'Chinua Achebe — Things Fall Apart',
        'Bapsi Sidhwa — Ice-Candy-Man (Cracking India)',
        'Frantz Fanon — The Wretched of the Earth'
      ],
      topics: [
        'Colonial Mimicry & Hybridity (Bhabha’s Frameworks)',
        'Subaltern Agency & The Historiography of Resistance',
        'Linguistic Decolonization and the English Tongue in South Asia',
        'Partition Literature and Communal Memory'
      ],
      learningOutcomes: [
        'Analyze complex subcontinental texts through contemporary theoretical lenses.',
        'Articulate nuanced arguments regarding cultural nationalism and diasporic displacement.',
        'Produce an original 4,000-word critical research paper.'
      ]
    },
    {
      id: 'crs-2',
      code: 'ENG-504',
      title: 'Classical Poetics & Renaissance Dramatic Traditions',
      level: 'Postgraduate / M.A.',
      institution: 'Senior Degree Programs',
      duration: 'Full Semester (16 Weeks)',
      overview: 'An in-depth historical exploration of classical dramatic theory starting from Aristotle’s Poetics progressing through Elizabethan and Jacobean tragic traditions.',
      coreTexts: [
        'Aristotle — Poetics',
        'William Shakespeare — Hamlet & King Lear',
        'Christopher Marlowe — Doctor Faustus',
        'Philip Sidney — An Apology for Poetry'
      ],
      topics: [
        'Aristotelian Mimesis, Catharsis & Hamartia',
        'The Renaissance Humanist Shift and Moral Philosophy in Drama',
        'Soliloquy, Dramatic Irony and Verse Structure (Iambic Pentameter)',
        'Revenge Tragedy Conventions and Metaphysical Poetry'
      ],
      learningOutcomes: [
        'Master the structural anatomy of classical and Renaissance tragedy.',
        'Perform close scansion and rhetorical analysis of Elizabethan dramatic poetry.'
      ]
    },
    {
      id: 'crs-3',
      code: 'ENG-302',
      title: 'Advanced English Stylistics & Applied Linguistics',
      level: 'Undergraduate / B.S. English',
      institution: 'Collegiate & Departmental Level',
      duration: 'Full Semester (16 Weeks)',
      overview: 'Bridging literary appreciation and systematic linguistic inquiry, focusing on phonology, syntax, foregrounding, and pragmatic textual interpretations.',
      coreTexts: [
        'Geoffrey Leech & Michael Short — Style in Fiction',
        'Paul Simpson — Stylistics: A Resource Book for Students',
        'Peter Verdonk — Stylistics (Oxford Introductions)'
      ],
      topics: [
        'Levels of Language: Phonology, Graphology, Lexis and Syntax',
        'Deviance and Foregrounding in Poetry and Prose',
        'Point of View, Discourse Presentation, and Narrative Voice',
        'Critical Discourse Analysis (CDA) in Media & Political Speeches'
      ],
      learningOutcomes: [
        'Apply rigorous linguistic metrics to analyze literary and non-literary discourses.',
        'Deconstruct stylistic choices made by modern prose authors.'
      ]
    },
    {
      id: 'crs-4',
      code: 'ENG-201',
      title: 'Rhetoric, Critical Thinking & Academic Composition',
      level: 'Undergraduate / Foundation Level',
      institution: 'Higher Secondary & Undergraduate Level',
      duration: 'Full Semester (16 Weeks)',
      overview: 'Transforming foundational language skills into sophisticated analytical essay writing, thesis argumentation, and logical debate.',
      coreTexts: [
        'Joseph M. Williams — Style: Toward Clarity and Grace',
        'Wayne C. Booth — The Craft of Research',
        'MLA Handbook for Writers of Research Papers (Latest Edition)'
      ],
      topics: [
        'The Classical Rhetorical Triangle: Ethos, Pathos, Logos',
        'Formulating Dialectical Thesis Statements and Topic Sentences',
        'Avoiding Fallacies: Deductive vs Inductive Argumentation',
        'Scholarly Citation Standards, Synthesis, and Paraphrasing Ethics'
      ],
      learningOutcomes: [
        'Draft rigorous, well-structured academic essays with proper citations.',
        'Evaluate complex arguments and detect logical fallacies.'
      ]
    },
    {
      id: 'crs-5',
      code: 'ENG-108',
      title: 'English for Academic & Professional Purposes (EAPP)',
      level: 'Professional / Medical & Engineering Students',
      institution: 'Professional & Degree Institutes',
      duration: 'Intensive Modular (12 Weeks)',
      overview: 'Specialized communication training designed for healthcare professionals, engineers, and future institutional leaders.',
      coreTexts: [
        'Adrian Wallwork — English for Academic Research',
        'David Crystal — The Cambridge Encyclopedia of the English Language'
      ],
      topics: [
        'Technical & Medical Documentation Standards',
        'Interpersonal Communication & Ethical Consultation Protocol',
        'Executive Presentations, Abstract Writing, and Conference Oratory'
      ],
      learningOutcomes: [
        'Communicate with precision and clarity in interdisciplinary settings.',
        'Draft formal clinical/technical summaries and research abstracts.'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#C8A04D]/15 text-[#C8A04D] border border-[#C8A04D]/30 inline-block">
          Curriculum & Courses
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] leading-tight">
          Academic Courses & Pedagogical Programs
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
          A comprehensive catalog of university-level literary, linguistic, and critical thinking courses designed and taught by Muhammad Sajid over fifteen years of collegiate education.
        </p>
      </div>

      {/* Courses List Accordion */}
      <div className="space-y-6">
        {courseList.map((course) => {
          const isOpen = expandedCourse === course.id;
          return (
            <div
              key={course.id}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/30 shadow-xs hover:border-[#C8A04D] transition-all overflow-hidden"
            >
              {/* Top Banner Clickable Header */}
              <button
                onClick={() => setExpandedCourse(isOpen ? null : course.id)}
                className="w-full p-6 sm:p-7 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer hover:bg-gray-50/50 dark:hover:bg-[#0E2A47]/20 transition-colors"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="px-2.5 py-1 rounded bg-[#0E2A47] text-[#C8A04D] font-mono text-xs font-bold border border-[#C8A04D]/40">
                      {course.code}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#C8A04D]/15 text-[#C8A04D] text-xs font-semibold">
                      {course.level}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                    {course.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {course.overview}
                  </p>
                </div>

                <div className="p-2 rounded-full bg-[#0E2A47]/10 dark:bg-[#0E2A47] text-[#C8A04D] shrink-0 self-end sm:self-center">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {/* Expanded Syllabus Breakdown */}
              {isOpen && (
                <div className="p-6 sm:p-7 border-t border-gray-100 dark:border-gray-800 bg-gray-50/40 dark:bg-[#06121E]/60 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
                  
                  {/* Topics Module */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-sm font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2 border-b border-[#C8A04D]/20 pb-2">
                      <Layers className="w-4 h-4 text-[#C8A04D]" />
                      Core Modular Topics
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
                      {course.topics.map((t, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C8A04D] mt-1.5 shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Core Texts */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-sm font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2 border-b border-[#C8A04D]/20 pb-2">
                      <BookOpen className="w-4 h-4 text-[#C8A04D]" />
                      Primary Reading List
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300 font-serif italic">
                      {course.coreTexts.map((text, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0E2A47] dark:bg-[#C8A04D] mt-1.5 shrink-0" />
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Expected Outcomes */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-sm font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2 border-b border-[#C8A04D]/20 pb-2">
                      <Award className="w-4 h-4 text-[#C8A04D]" />
                      Learning Outcomes
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
                      {course.learningOutcomes.map((out, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-[#C8A04D] mt-0.5 shrink-0" />
                          <span>{out}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
