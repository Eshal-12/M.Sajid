import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, BookOpen, Calendar, Download, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenCvModal?: () => void;
  onOpenAppointmentModal: () => void;
}

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Advisory Board', href: '#advisory-board' },
  { name: 'Awards', href: '#awards' },
  { name: 'Research', href: '#research' },
  { name: 'Publications', href: '#publications' },
  { name: 'Philosophy', href: '#philosophy' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenCvModal,
  onOpenAppointmentModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state for header background
      setIsScrolled(window.scrollY > 20);

      // Calculate scroll progress percentage
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);

      // Determine active section
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent">
        <div 
          className="h-full bg-gradient-to-r from-[#0E2A47] via-[#C8A04D] to-[#0E2A47] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F8F7F3]/95 dark:bg-[#081B30]/95 backdrop-blur-md shadow-md py-3 border-b border-[#C8A04D]/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Scholar Name */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full border-2 border-[#C8A04D] overflow-hidden bg-[#0E2A47] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0">
              <img
                src={PERSONAL_INFO.logoUrl}
                alt="Muhammad Sajid Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#0E2A47] dark:text-[#F8F7F3] group-hover:text-[#C8A04D] transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="hidden sm:block text-[10px] font-semibold tracking-widest uppercase text-[#C8A04D]">
                Senior Educator & Academic Leader
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.slice(0, 9).map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-2.5 py-1.5 rounded-md text-xs xl:text-sm font-medium transition-all ${
                    isActive
                      ? 'text-[#0E2A47] dark:text-[#C8A04D] font-bold bg-[#C8A04D]/15 border-b-2 border-[#C8A04D]'
                      : 'text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 hover:text-[#0E2A47] dark:hover:text-[#C8A04D] hover:bg-[#C8A04D]/10'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            {/* Dropdown or More links */}
            <div className="relative group/more">
              <button className="px-2.5 py-1.5 rounded-md text-xs xl:text-sm font-medium text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 hover:text-[#0E2A47] dark:hover:text-[#C8A04D] flex items-center gap-1">
                <span>More</span>
                <ChevronRight className="w-3 h-3 group-hover/more:rotate-90 transition-transform" />
              </button>
              <div className="absolute right-0 top-full pt-2 opacity-0 pointer-events-none group-hover/more:opacity-100 group-hover/more:pointer-events-auto transition-all duration-200">
                <div className="bg-[#FFFFFF] dark:bg-[#0E2A47] border border-[#C8A04D]/30 rounded-lg shadow-xl p-2 w-48 space-y-1">
                  {NAV_LINKS.slice(9).map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="block px-3 py-1.5 rounded text-xs font-medium text-[#1E1E1E] dark:text-[#F8F7F3] hover:bg-[#C8A04D]/15 hover:text-[#C8A04D] transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Action CTAs & Dark Mode Toggle */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenAppointmentModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-semibold text-xs transition-all shadow-md"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C8A04D]" />
              <span>Consultation</span>
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-[#F8F7F3] dark:bg-[#091726] border border-gray-300 dark:border-gray-700 text-[#0E2A47] dark:text-[#C8A04D] hover:scale-105 transition-all"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-[#F8F7F3] dark:bg-[#091726] border border-gray-300 dark:border-gray-700 text-[#0E2A47] dark:text-[#C8A04D]"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#0E2A47] text-[#F8F7F3] hover:bg-[#C8A04D] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFFFF] dark:bg-[#081B30] border-b border-[#C8A04D]/30 px-4 pt-3 pb-6 shadow-2xl space-y-2 animate-lightbox">
            <div className="grid grid-cols-2 gap-1.5 pb-3 border-b border-gray-200 dark:border-gray-800">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-xs font-semibold text-[#0E2A47] dark:text-[#F8F7F3] hover:bg-[#C8A04D]/15 hover:text-[#C8A04D]"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAppointmentModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#0E2A47] text-[#F8F7F3] font-bold text-xs"
              >
                <Calendar className="w-4 h-4 text-[#C8A04D]" />
                <span>Book Academic Consultation</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
