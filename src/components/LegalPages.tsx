import React from 'react';
import { Shield, FileText, Lock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3 text-center sm:text-left border-b border-[#C8A04D]/30 pb-6">
        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#C8A04D]/15 text-[#C8A04D] border border-[#C8A04D]/30 inline-block">
          Legal & Privacy
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
          Privacy Policy
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          Last Updated: 2024 • Academic & Mentorship Integrity
        </p>
      </div>

      <div className="space-y-6 text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-sans">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#C8A04D]" />
            1. Information Collection & Purpose
          </h2>
          <p>
            This academic portfolio website operates to showcase the pedagogical, scholarly, and administrative work of Muhammad Sajid. When you utilize the contact form or consultation booking utility, any submitted details (such as your name, institutional email address, phone number, and inquiry message) are treated with the highest degree of confidentiality.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#C8A04D]" />
            2. Academic Confidentiality & Research Data
          </h2>
          <p>
            All communications concerning dissertation reviews, student counseling, institutional curricula consultations, and academic advisory requests are kept strictly private and never shared, sold, or distributed to third-party commercial entities.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-[#C8A04D]" />
            3. Cookies & Analytics
          </h2>
          <p>
            This site uses standard, lightweight local client-side preferences (such as theme preferences) purely to enhance user navigation. No invasive advertising tracking cookies or biometric data harvesting mechanisms are deployed.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
            4. Inquiries & Contact
          </h2>
          <p>
            For any inquiries regarding data protection or academic integrity questions, you may directly communicate through the <Link to="/contact" className="text-[#C8A04D] font-bold underline">Contact Page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
};

export const TermsAndConditions: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-3 text-center sm:text-left border-b border-[#C8A04D]/30 pb-6">
        <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#C8A04D]/15 text-[#C8A04D] border border-[#C8A04D]/30 inline-block">
          Academic Terms
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
          Terms and Conditions
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          Last Updated: 2024 • Scholarly Code of Conduct
        </p>
      </div>

      <div className="space-y-6 text-sm text-gray-700 dark:text-gray-200 leading-relaxed font-sans">
        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#C8A04D]" />
            1. Intellectual Property & Citation Ethics
          </h2>
          <p>
            All published articles, syllabi outlines, pedagogical philosophies, lecture commentaries, and research abstracts available on this website are the intellectual property of Muhammad Sajid unless otherwise cited. Scholars and educators are welcome to reference this material for non-commercial educational purposes provided proper scholarly attribution is maintained (e.g. MLA/APA citation).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
            2. Academic Consultations & Advisory Scope
          </h2>
          <p>
            Advisory sessions, syllabus critiques, and mentorship meetings booked through this portal constitute professional academic advice based on fifteen years of collegiate experience. They do not constitute formal university admission guarantees or legal representations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
            3. Respectful Academic Discourse
          </h2>
          <p>
            Inquiries and correspondence sent through this website are expected to uphold the tenets of respectful, civil, and professional academic exchange.
          </p>
        </section>
      </div>
    </div>
  );
};
