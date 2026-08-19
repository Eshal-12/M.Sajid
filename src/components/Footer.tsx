import React from 'react';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp, BookOpen, Globe, Mail, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#081B30] text-[#F8F7F3] border-t-2 border-[#C8A04D]/40 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#C8A04D_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#C8A04D]/20">
          
          {/* Brand & Portrait Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border-2 border-[#C8A04D] overflow-hidden bg-[#0E2A47] shrink-0 shadow-md">
                <img
                  src={PERSONAL_INFO.logoUrl}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#F8F7F3]">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A04D]">
                  {PERSONAL_INFO.heroHeadline}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans max-w-md">
              Senior Educator, Academic Leader, and Literary Researcher dedicated to inspiring thought, elevating institutional standards, and contributing to subcontinental humanities scholarship.
            </p>

            <div className="p-3 rounded-xl bg-[#0E2A47] border border-[#C8A04D]/30 inline-block">
              <p className="font-serif italic text-xs text-[#C8A04D]">
                "{PERSONAL_INFO.motto}"
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#C8A04D] border-b border-[#C8A04D]/30 pb-1">
              Quick Pages
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs text-gray-300">
              <li><Link to="/" className="hover:text-[#C8A04D] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#C8A04D] transition-colors">Biography</Link></li>
              <li><Link to="/services" className="hover:text-[#C8A04D] transition-colors">Services</Link></li>
              <li><Link to="/courses" className="hover:text-[#C8A04D] transition-colors">Courses</Link></li>
              <li><Link to="/experience" className="hover:text-[#C8A04D] transition-colors">Experience</Link></li>
              <li><Link to="/leadership" className="hover:text-[#C8A04D] transition-colors">Leadership</Link></li>
              <li><Link to="/research" className="hover:text-[#C8A04D] transition-colors">Research</Link></li>
              <li><Link to="/awards" className="hover:text-[#C8A04D] transition-colors">Honors & Awards</Link></li>
              <li><Link to="/testimonials" className="hover:text-[#C8A04D] transition-colors">Testimonials</Link></li>
              <li><Link to="/blog" className="hover:text-[#C8A04D] transition-colors">Articles & Blog</Link></li>
              <li><Link to="/contact" className="hover:text-[#C8A04D] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Scholarly Profiles & Journal Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#C8A04D] border-b border-[#C8A04D]/30 pb-1">
              Scholarly & Journal Portals
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href="https://theindusauguries.org"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#0E2A47] border border-[#C8A04D]/30 flex items-center justify-between hover:border-[#C8A04D] transition-all group"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#C8A04D]" />
                  <span className="font-bold text-gray-200 group-hover:text-[#C8A04D]">The Indus Auguries</span>
                </div>
                <Globe className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#C8A04D]" />
              </a>

              <a
                href="https://scholar.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#0E2A47] border border-[#C8A04D]/30 flex items-center justify-between hover:border-[#C8A04D] transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#C8A04D]" />
                  <span className="font-bold text-gray-200 group-hover:text-[#C8A04D]">Google Scholar</span>
                </div>
                <Globe className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#C8A04D]" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Muhammad Sajid. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-[#C8A04D] transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms-and-conditions" className="hover:text-[#C8A04D] transition-colors">Terms & Conditions</Link>
          </div>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0E2A47] border border-[#C8A04D]/40 text-[#C8A04D] hover:bg-[#C8A04D] hover:text-[#0E2A47] font-bold transition-all shadow-md"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
