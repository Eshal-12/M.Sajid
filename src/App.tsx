import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Statistics } from './components/Statistics';
import { Experience } from './components/Experience';
import { Leadership } from './components/Leadership';
import { AdvisoryBoard } from './components/AdvisoryBoard';
import { Awards } from './components/Awards';
import { ResearchInterests } from './components/ResearchInterests';
import { Publications } from './components/Publications';
import { TeachingPhilosophy } from './components/TeachingPhilosophy';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Services } from './components/Services';
import { Courses } from './components/Courses';
import { Blog } from './components/Blog';
import { PrivacyPolicy, TermsAndConditions } from './components/LegalPages';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { AppointmentModal } from './components/AppointmentModal';
import { Award } from './types';
import { PERSONAL_INFO } from './data/portfolioData';
import { BookOpen, User, Briefcase, Award as AwardIcon, FileText, Image, Mail, ArrowRight, Shield, Star, CheckCircle, GraduationCap, Sparkles } from 'lucide-react';

// ScrollToTop component for smooth route changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Top Multi-Page Header Navigation
function AppHeader({ onOpenAppointment }: { onOpenAppointment: () => void }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pages = [
    { name: 'Home', path: '/' },
    { name: 'Biography', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Courses', path: '/courses' },
    { name: 'Experience', path: '/experience' },
    { name: 'Leadership', path: '/leadership' },
    { name: 'Research', path: '/research' },
    { name: 'Awards', path: '/awards' },
    { name: 'Blog', path: '/blog' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F8F7F3]/95 dark:bg-[#081B30]/95 backdrop-blur-md border-b border-[#C8A04D]/30 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full border-2 border-[#C8A04D] overflow-hidden bg-[#0E2A47] shrink-0 shadow-md group-hover:scale-105 transition-transform">
            <img
              src={PERSONAL_INFO.logoUrl}
              alt="Muhammad Sajid Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] group-hover:text-[#C8A04D] transition-colors">
              Muhammad Sajid
            </span>
            <span className="block text-[10px] font-semibold tracking-widest uppercase text-[#C8A04D]">
              Senior Educator & Literary Scholar
            </span>
          </div>
        </Link>

        {/* Desktop Route Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {pages.map((p) => {
            const isActive = location.pathname === p.path;
            return (
              <Link
                key={p.path}
                to={p.path}
                className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#0E2A47] text-[#F8F7F3] dark:bg-[#C8A04D] dark:text-[#0E2A47] shadow-md'
                    : 'text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 hover:text-[#0E2A47] dark:hover:text-[#C8A04D] hover:bg-[#C8A04D]/10'
                }`}
              >
                {p.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenAppointment}
            className="px-3.5 py-1.5 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-semibold text-xs transition-all shadow-md flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-[#C8A04D]" />
            <span className="hidden sm:inline">Book Consultation</span>
            <span className="sm:hidden">Book</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg bg-[#0E2A47] text-[#F8F7F3]"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] dark:bg-[#081B30] border-b border-[#C8A04D]/30 px-4 py-4 space-y-2">
          {pages.map((p) => (
            <Link
              key={p.path}
              to={p.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2 rounded-lg text-sm font-semibold ${
                location.pathname === p.path
                  ? 'bg-[#0E2A47] text-[#F8F7F3] dark:bg-[#C8A04D] dark:text-[#0E2A47]'
                  : 'text-[#0E2A47] dark:text-[#F8F7F3]'
              }`}
            >
              {p.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

// PAGE 1: HOME PAGE
function HomePage({ onOpenAppointment }: { onOpenAppointment: () => void }) {
  return (
    <div className="space-y-12">
      <Hero onOpenAppointmentModal={onOpenAppointment} />
      <Statistics />
      <TeachingPhilosophy />
      
      {/* Featured Teaser Grid linking to distinct pages */}
      <section className="py-16 bg-[#FFFFFF] dark:bg-[#091726] border-y border-[#C8A04D]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-3xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
              Explore Distinct Academic Domains
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
              Navigate through focused pages dedicated to research, teaching history, leadership, and public scholarship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/about" className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 hover:border-[#C8A04D] shadow-sm hover:shadow-lg transition-all group">
              <User className="w-8 h-8 text-[#C8A04D] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">Biography & Origin</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                Discover the academic upbringing, educational background, and core pedagogical philosophy.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C8A04D]">
                Read Profile <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link to="/services" className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 hover:border-[#C8A04D] shadow-sm hover:shadow-lg transition-all group">
              <GraduationCap className="w-8 h-8 text-[#C8A04D] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">Academic Services</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                Curriculum design, faculty training workshops, institutional governance, and research advisory.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C8A04D]">
                Explore Services <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link to="/courses" className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 hover:border-[#C8A04D] shadow-sm hover:shadow-lg transition-all group">
              <BookOpen className="w-8 h-8 text-[#C8A04D] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">Courses & Curriculum</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                Postcolonial literature, classical poetics, English stylistics, and critical thinking syllabi.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C8A04D]">
                View Syllabi <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link to="/experience" className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 hover:border-[#C8A04D] shadow-sm hover:shadow-lg transition-all group">
              <Briefcase className="w-8 h-8 text-[#C8A04D] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">Academic Experience</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                Detailed timeline of teaching tenures across universities, degree colleges, and institutes.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C8A04D]">
                View Tenures <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link to="/research" className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 hover:border-[#C8A04D] shadow-sm hover:shadow-lg transition-all group">
              <FileText className="w-8 h-8 text-[#C8A04D] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">Publications & Research</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                Monographs, journal articles, and subcontinental postcolonial literature studies.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C8A04D]">
                Browse Papers <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link to="/blog" className="p-6 rounded-2xl bg-[#F8F7F3] dark:bg-[#081B30] border border-[#C8A04D]/30 hover:border-[#C8A04D] shadow-sm hover:shadow-lg transition-all group">
              <Sparkles className="w-8 h-8 text-[#C8A04D] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">Articles & Essays</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                Pedagogical reflections, literary criticisms, and thoughts on higher education reform.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#C8A04D]">
                Read Essays <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
}

// PAGE 2: ABOUT / BIOGRAPHY PAGE
function AboutPage() {
  return (
    <div className="py-8 space-y-12">
      <About />
      <TeachingPhilosophy />
    </div>
  );
}

// PAGE 3: EXPERIENCE PAGE
function ExperiencePage() {
  return (
    <div className="py-8 space-y-12">
      <Experience />
    </div>
  );
}

// PAGE 4: LEADERSHIP & ADVISORY BOARD PAGE
function LeadershipPage() {
  return (
    <div className="py-8 space-y-12">
      <Leadership />
      <AdvisoryBoard />
    </div>
  );
}

// PAGE 5: RESEARCH & PUBLICATIONS PAGE
function ResearchPage() {
  return (
    <div className="py-8 space-y-12">
      <ResearchInterests />
      <Publications />
    </div>
  );
}

// PAGE 6: HONORS & AWARDS PAGE
function AwardsPage({ onSelectAward }: { onSelectAward: (a: Award) => void }) {
  return (
    <div className="py-8 space-y-12">
      <Awards onSelectAward={onSelectAward} />
    </div>
  );
}

// PAGE 7: SERVICES PAGE
function ServicesPage({ onOpenAppointment }: { onOpenAppointment: () => void }) {
  return (
    <div className="py-8">
      <Services onOpenAppointmentModal={onOpenAppointment} />
    </div>
  );
}

// PAGE 8: COURSES PAGE
function CoursesPage() {
  return (
    <div className="py-8">
      <Courses />
    </div>
  );
}

// PAGE 9: BLOG PAGE
function BlogPage() {
  return (
    <div className="py-8">
      <Blog />
    </div>
  );
}

// PAGE 10: TESTIMONIALS PAGE
function TestimonialsPage() {
  return (
    <div className="py-8">
      <Testimonials />
    </div>
  );
}

// PAGE 11: CONTACT PAGE
function ContactPage({ onOpenAppointment }: { onOpenAppointment: () => void }) {
  return (
    <div className="py-8">
      <Contact onOpenAppointmentModal={onOpenAppointment} />
    </div>
  );
}

// PAGE 12 & 13: LEGAL PAGES
function PrivacyPolicyPage() {
  return (
    <div className="py-8">
      <PrivacyPolicy />
    </div>
  );
}

function TermsAndConditionsPage() {
  return (
    <div className="py-8">
      <TermsAndConditions />
    </div>
  );
}

// MAIN APP ROUTER
export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isAppointmentOpen, setIsAppointmentOpen] = useState<boolean>(false);

  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageSrc: string;
    title: string;
    subtitle?: string;
    caption?: string;
  }>({
    isOpen: false,
    imageSrc: '',
    title: ''
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSelectAward = (award: Award) => {
    setLightboxState({
      isOpen: true,
      imageSrc: award.image,
      title: award.title,
      subtitle: `${award.organization} (${award.year}) — Category: ${award.category}`,
      caption: award.description
    });
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors font-sans selection:bg-[#C8A04D]/30 flex flex-col justify-between">
        
        <div>
          <AppHeader
            onOpenAppointment={() => setIsAppointmentOpen(true)}
          />

          <main className="min-h-[70vh]">
            <Routes>
              {/* Sitemap & Core Navigation Routes */}
              <Route path="/" element={<HomePage onOpenAppointment={() => setIsAppointmentOpen(true)} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage onOpenAppointment={() => setIsAppointmentOpen(true)} />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage onOpenAppointment={() => setIsAppointmentOpen(true)} />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />

              {/* Extended Portfolio Routes */}
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/awards" element={<AwardsPage onSelectAward={handleSelectAward} />} />
              <Route path="/gallery" element={<AwardsPage onSelectAward={handleSelectAward} />} />
            </Routes>
          </main>
        </div>

        <Footer />

        <LightboxModal
          isOpen={lightboxState.isOpen}
          onClose={() => setLightboxState({ ...lightboxState, isOpen: false })}
          imageSrc={lightboxState.imageSrc}
          title={lightboxState.title}
          subtitle={lightboxState.subtitle}
          caption={lightboxState.caption}
        />

        <AppointmentModal
          isOpen={isAppointmentOpen}
          onClose={() => setIsAppointmentOpen(false)}
        />

      </div>
    </BrowserRouter>
  );
}
