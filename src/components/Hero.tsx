import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Award, BookOpen, Sparkles, ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenCvModal?: () => void;
  onOpenAppointmentModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAppointmentModal }) => {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3]">
      {/* Background Subtle Watermark / Grid Shapes */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[radial-gradient(#0E2A47_1px,transparent_1px)] dark:bg-[radial-gradient(#C8A04D_1px,transparent_1px)] [background-size:24px_24px]" />
      
      {/* Subtle Gold Light Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C8A04D]/10 dark:bg-[#C8A04D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Portrait Image with Motion Animation & Badges */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center order-2 lg:order-1"
          >
            <div className="relative group max-w-sm sm:max-w-md w-full">
              
              {/* Gold Ornamental Outer Frame with subtle pulse */}
              <motion.div 
                animate={{ scale: [1.02, 1.05, 1.02] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-3 rounded-full border-2 border-[#C8A04D]/30 dark:border-[#C8A04D]/40 pointer-events-none" 
              />
              <div className="absolute -inset-1.5 rounded-full border border-[#0E2A47]/20 dark:border-[#C8A04D]/60 pointer-events-none" />

              {/* Main Circular Portrait Wrapper */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 mx-auto rounded-full overflow-hidden shadow-2xl border-4 border-[#FFFFFF] dark:border-[#0E2A47] bg-[#0E2A47]">
                <img
                  src={PERSONAL_INFO.portraitUrl}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2A47]/60 via-transparent to-transparent opacity-40" />
              </div>

              {/* Floating Stat Badge 1: Experience */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-2 -left-2 sm:bottom-4 sm:left-0 bg-[#FFFFFF] dark:bg-[#0E2A47] border border-[#C8A04D]/40 rounded-xl p-3 shadow-xl flex items-center gap-3"
              >
                <div className="p-2.5 rounded-lg bg-[#0E2A47] text-[#C8A04D]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-serif font-bold text-base text-[#0E2A47] dark:text-[#F8F7F3] leading-none">
                    15+ Years
                  </p>
                  <p className="text-[11px] font-medium text-[#6B7280] dark:text-[#C8A04D]/90 mt-0.5">
                    Academic Leadership
                  </p>
                </div>
              </motion.div>

              {/* Floating Stat Badge 2: Students */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute top-6 -right-2 sm:top-10 sm:-right-4 bg-[#FFFFFF] dark:bg-[#0E2A47] border border-[#C8A04D]/40 rounded-xl p-3 shadow-xl flex items-center gap-3"
              >
                <div className="p-2.5 rounded-lg bg-[#C8A04D] text-[#0E2A47]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-serif font-bold text-base text-[#0E2A47] dark:text-[#F8F7F3] leading-none">
                    1,000+
                  </p>
                  <p className="text-[11px] font-medium text-[#6B7280] dark:text-[#C8A04D]/90 mt-0.5">
                    Scholars Mentored
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* Right Side: Headline, Roles, Biography, Buttons */}
          <div className="lg:col-span-7 order-1 lg:order-2 text-center lg:text-left space-y-6">
            
            {/* Top Academic Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E2A47]/10 dark:bg-[#C8A04D]/15 border border-[#0E2A47]/20 dark:border-[#C8A04D]/30 text-[#0E2A47] dark:text-[#C8A04D] text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A04D]" />
              <span>Senior Lecturer & Scholar</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight leading-none">
                {PERSONAL_INFO.name}
              </h1>

              {/* Role Subtitle Pills / List */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                {PERSONAL_INFO.titles.slice(0, 4).map((role, i) => (
                  <span
                    key={i}
                    className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-md bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/30 text-[#0E2A47] dark:text-[#C8A04D] shadow-xs"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="font-sans text-base sm:text-lg text-[#1E1E1E]/80 dark:text-[#F8F7F3]/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PERSONAL_INFO.shortBio}
            </p>

            {/* Academic Motto Callout */}
            <div className="p-4 rounded-xl bg-[#FFFFFF]/80 dark:bg-[#0E2A47]/60 border-l-4 border-[#C8A04D] shadow-sm max-w-2xl mx-auto lg:mx-0 text-left">
              <p className="font-serif italic text-sm md:text-base text-[#0E2A47] dark:text-[#C8A04D] font-medium">
                "{PERSONAL_INFO.motto}"
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                to="/about"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-semibold text-sm transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5"
              >
                <Compass className="w-4 h-4 text-[#C8A04D]" />
                <span>Explore Academic Journey</span>
              </Link>

              <button
                onClick={onOpenAppointmentModal}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C8A04D]/15 hover:bg-[#C8A04D] text-[#0E2A47] dark:text-[#C8A04D] dark:hover:text-[#0E2A47] border border-[#C8A04D]/40 font-semibold text-sm transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
                <span>Contact / Book Consultation</span>
              </button>
            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center text-xs font-semibold uppercase tracking-widest text-[#6B7280] dark:text-[#C8A04D]/80 hover:text-[#0E2A47] dark:hover:text-[#C8A04D] transition-colors gap-2"
          >
            <span>Scroll Down</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
