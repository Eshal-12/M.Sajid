import React from 'react';
import { BookOpen, GraduationCap, Users, FileCheck, Award, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServicesProps {
  onOpenAppointmentModal: () => void;
}

export const Services: React.FC<ServicesProps> = ({ onOpenAppointmentModal }) => {
  const servicesList = [
    {
      id: 'srv-1',
      title: 'Curriculum Design & Syllabi Development',
      category: 'Institutional Advisory',
      icon: BookOpen,
      summary: 'Crafting rigorous, contemporary English literature and language curricula aligned with national higher education benchmarks and global literary standards.',
      deliverables: [
        'Curricular syllabus alignment & learning outcomes framework',
        'Contemporary text selections with postcolonial and classical balance',
        'Pedagogical guides and examination assessment rubrics'
      ],
      targetAudience: 'Colleges, Universities & Academic Boards'
    },
    {
      id: 'srv-2',
      title: 'Faculty Mentorship & Pedagogical Training',
      category: 'Professional Development',
      icon: Users,
      summary: 'Conducting intensive masterclasses and workshops on Socratic seminar methods, interactive classroom dynamics, and student-centered literary analysis.',
      deliverables: [
        'Interactive teaching methodology workshops',
        'Continuous pedagogical assessment and peer review frameworks',
        'Teacher evaluation rubrics and classroom management guidelines'
      ],
      targetAudience: 'Lecturers, Senior Faculty & Department Heads'
    },
    {
      id: 'srv-3',
      title: 'Scholarly Review & Research Advisory',
      category: 'Research Mentorship',
      icon: FileCheck,
      summary: 'Providing expert guidance on thesis structuring, literary critical methodologies, hermeneutic analysis, and peer-reviewed academic journal publications.',
      deliverables: [
        'M.A. & M.Phil research proposal vetting and bibliography curation',
        'Methodological structuring and theoretical grounding',
        'Pre-submission peer review & manuscript refine'
      ],
      targetAudience: 'Postgraduate Scholars & Early-Career Researchers'
    },
    {
      id: 'srv-4',
      title: 'Institutional Accreditation & Board Consulting',
      category: 'Governance & Leadership',
      icon: Award,
      summary: 'Advising educational leadership councils on quality enhancement cell (QEC) parameters, examination integrity, and academic strategic governance.',
      deliverables: [
        'Academic audit and departmental performance metrics',
        'Strategic governance roadmaps for private & public institutions',
        'Advisory board representation and policy formulation'
      ],
      targetAudience: 'Academic Trust Boards, Deans & College Principals'
    },
    {
      id: 'srv-5',
      title: 'Advanced Rhetoric & Oratory Masterclasses',
      category: 'Specialized Coaching',
      icon: MessageSquare,
      summary: 'High-level training in persuasive discourse, classical rhetoric, academic debate moderation, and formal keynote delivery for scholars and student leaders.',
      deliverables: [
        'Public speaking and parliamentary debate coaching',
        'Deconstruction of classical rhetorical techniques (Ethos, Pathos, Logos)',
        'Conference presentation rehearsals and speech critique'
      ],
      targetAudience: 'Student Debaters, Valedictorians & Executives'
    },
    {
      id: 'srv-6',
      title: 'Academic Career & Higher Studies Counseling',
      category: 'Student Mentorship',
      icon: GraduationCap,
      summary: 'Personalized guidance for aspiring scholars on graduate admissions, scholarship applications, research statement drafting, and academic trajectory planning.',
      deliverables: [
        'Statement of Purpose (SOP) and academic CV development',
        'University placement advisement for literature and humanities',
        'Comprehensive interview preparation sessions'
      ],
      targetAudience: 'Undergraduate & Post-Graduate Students'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#C8A04D]/15 text-[#C8A04D] border border-[#C8A04D]/30 inline-block">
          Academic Services & Consulting
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] leading-tight">
          Pedagogical Excellence & Academic Advisory
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
          Leveraging over 15 years of distinguished institutional leadership and literary scholarship to empower universities, faculty members, and emerging researchers.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesList.map((srv) => {
          const Icon = srv.icon;
          return (
            <div
              key={srv.id}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/25 p-7 shadow-xs hover:shadow-xl hover:border-[#C8A04D] transition-all flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-xl bg-[#0E2A47] text-[#C8A04D] border border-[#C8A04D]/30 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#C8A04D]/10 text-[#C8A04D] border border-[#C8A04D]/20">
                    {srv.category}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] group-hover:text-[#C8A04D] transition-colors leading-snug">
                  {srv.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {srv.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D]">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300">
                    {srv.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A04D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs">
                <span className="text-gray-500 dark:text-gray-400 italic">
                  For: {srv.targetAudience}
                </span>
                <button
                  onClick={onOpenAppointmentModal}
                  className="font-bold text-[#C8A04D] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Inquire <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Banner */}
      <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#0E2A47] via-[#081B30] to-[#0E2A47] border border-[#C8A04D]/40 text-[#F8F7F3] flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F7F3]">
            Request a Custom Academic Consultation
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
            Whether organizing an institutional faculty development program or seeking personalized research mentorship, reach out directly to schedule a session.
          </p>
        </div>
        <button
          onClick={onOpenAppointmentModal}
          className="px-6 py-3.5 rounded-xl bg-[#C8A04D] text-[#0E2A47] font-bold text-sm shadow-md hover:bg-[#b58f3f] transition-all shrink-0 cursor-pointer"
        >
          Book Consultation
        </button>
      </div>

    </div>
  );
};
