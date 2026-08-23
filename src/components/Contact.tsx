import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Clock, Calendar, Send, CheckCircle2, MessageSquare, ExternalLink, RefreshCw, User, HelpCircle } from 'lucide-react';

interface ContactProps {
  onOpenAppointmentModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenAppointmentModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Academic Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const whatsappPhone = PERSONAL_INFO.contact.whatsappNumber || '923459889876';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct formatted WhatsApp message
    const formattedText = 
`*Academic Correspondence — Prof. Muhammad Sajid*
━━━━━━━━━━━━━━━━━━━━
👤 *Sender:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Phone / WhatsApp:* ${formData.phone.trim() || 'Not provided'}
🏷️ *Subject:* ${formData.subject}
━━━━━━━━━━━━━━━━━━━━
📝 *Message:*
${formData.message}
━━━━━━━━━━━━━━━━━━━━
_Sent via academic portfolio portal_`;

    const encodedMessage = encodeURIComponent(formattedText);
    const generatedUrl = `https://wa.me/${whatsappPhone}?text=${encodedMessage}`;
    setWhatsappUrl(generatedUrl);
    setSubmitted(true);

    // Directly open WhatsApp with recipient +92 345 9889876
    try {
      const link = document.createElement('a');
      link.href = generatedUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      window.open(generatedUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleQuickChat = () => {
    const defaultText = encodeURIComponent(`Hello Prof. Muhammad Sajid, I am reaching out through your academic portfolio regarding an inquiry.`);
    window.open(`https://wa.me/${whatsappPhone}?text=${defaultText}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-[#F8F7F3] dark:bg-[#081B30] text-[#1E1E1E] dark:text-[#F8F7F3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 inline-block mb-3">
            Academic Communication Desk
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] tracking-tight">
            Contact & Consultation
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6B7280] dark:text-gray-300 mt-2 px-2">
            Reach out for academic inquiries, speaking engagements, research collaborations, or student advisement.
          </p>
          <div className="w-16 h-1 bg-[#C8A04D] mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#0E2A47] text-[#F8F7F3] border border-[#C8A04D]/40 shadow-2xl space-y-6">
              
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8A04D] block mb-1">
                  Faculty Office
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F7F3]">
                  Muhammad Sajid
                </h3>
                <p className="text-xs text-gray-300 mt-0.5">
                  Senior Lecturer & Academic Administrator
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#C8A04D]/20 text-xs sm:text-sm">
                
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#C8A04D] text-[#0E2A47] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase text-[#C8A04D] block">
                      Academic Email
                    </span>
                    <a href={`mailto:${PERSONAL_INFO.contact.email}`} className="font-medium hover:underline text-gray-200 break-all">
                      {PERSONAL_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#C8A04D] text-[#0E2A47] shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#C8A04D] block">
                      Telephone / WhatsApp
                    </span>
                    <a href={`https://wa.me/${whatsappPhone}`} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline text-gray-200">
                      {PERSONAL_INFO.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#C8A04D] text-[#0E2A47] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#C8A04D] block">
                      Office Location
                    </span>
                    <p className="font-medium text-gray-200">
                      {PERSONAL_INFO.contact.office}
                    </p>
                    <p className="text-xs text-gray-400">
                      {PERSONAL_INFO.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#C8A04D] text-[#0E2A47] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#C8A04D] block">
                      Consultation Hours
                    </span>
                    <p className="font-medium text-gray-200">
                      {PERSONAL_INFO.contact.officeHours}
                    </p>
                  </div>
                </div>

              </div>

              {/* Appointment Booking Banner CTA */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#081B30] border border-[#C8A04D]/40 space-y-3">
                <div className="flex items-center gap-2 text-[#C8A04D]">
                  <Calendar className="w-5 h-5 shrink-0" />
                  <h4 className="font-serif text-base font-bold">
                    Schedule Formal Consultation
                  </h4>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Book a reserved 30-minute academic consultation slot for thesis guidance or research review.
                </p>
                <button
                  onClick={onOpenAppointmentModal}
                  className="w-full py-2.5 rounded-xl bg-[#C8A04D] hover:bg-[#B58D3A] text-[#0E2A47] font-bold text-xs transition-all shadow-md cursor-pointer"
                >
                  Open Booking Calendar
                </button>
              </div>

            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#FFFFFF] dark:bg-[#091726] border border-[#C8A04D]/30 shadow-xl space-y-6">
              
              <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                  Send a Direct Message
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Fill in your inquiry details below. When you click "Send Message", your formatted inquiry will be directed straight to WhatsApp.
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-8 sm:py-12 space-y-5">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border-2 border-emerald-500">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                      Message Sent
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6B7280] dark:text-gray-300 max-w-md mx-auto leading-relaxed px-2">
                      Thank you, <span className="font-bold text-[#0E2A47] dark:text-[#C8A04D]">{formData.name}</span>. Your message has been prepared and routed to WhatsApp.
                    </p>
                  </div>

                  {/* WhatsApp Direct Open Button */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-bold text-sm transition-all shadow-md"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1" />
                    </a>

                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', subject: 'General Academic Inquiry', message: '' });
                      }}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-[#0E2A47] dark:hover:bg-[#C8A04D] text-[#0E2A47] dark:text-[#F8F7F3] dark:hover:text-[#0E2A47] text-xs font-bold transition-all"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Send Another</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Dr. Ayesha Siddiqui"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g., ayesha@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                        Your Contact / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g., +92 300 1234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                        Subject Matter *
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                      >
                        <option value="General Academic Inquiry">General Academic Inquiry</option>
                        <option value="Research Collaboration & Submissions">Research Collaboration & Submissions</option>
                        <option value="Guest Keynote / Lecture Invitation">Guest Keynote / Lecture Invitation</option>
                        <option value="Student Mentorship & Thesis Review">Student Mentorship & Thesis Review</option>
                        <option value="The Indus Auguries Journal Inquiry">The Indus Auguries Journal Inquiry</option>
                        <option value="Academic Course / Curriculum Advisory">Academic Course / Curriculum Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                      Message Body *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Type your official message here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-3 sm:py-2.5 rounded-xl bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-bold text-sm tracking-wide transition-all shadow-md active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#C8A04D]" />
                    <span>Send Message</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

