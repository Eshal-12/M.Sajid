import React, { useState } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, Building, CheckCircle2, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';
import { AppointmentFormData } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    name: '',
    email: '',
    phone: '',
    affiliation: '',
    purpose: 'Academic Consultation',
    preferredDate: '',
    preferredTime: '10:00 AM - 11:00 AM',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  if (!isOpen) return null;

  const whatsappPhone = PERSONAL_INFO.contact.whatsappNumber || '923459889876';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct formatted consultation WhatsApp message
    const formattedText = 
`*Consultation Request — Prof. Muhammad Sajid*
━━━━━━━━━━━━━━━━━━━━
👤 *Applicant:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Phone / WhatsApp:* ${formData.phone.trim() || 'Not provided'}
🏛️ *Affiliation:* ${formData.affiliation.trim() || 'Not specified'}
🎯 *Purpose:* ${formData.purpose}
📅 *Preferred Date:* ${formData.preferredDate}
⏰ *Preferred Time:* ${formData.preferredTime}
━━━━━━━━━━━━━━━━━━━━
📝 *Agenda / Topic Notes:*
${formData.notes.trim() || 'No additional notes provided.'}
━━━━━━━━━━━━━━━━━━━━
_Submitted via academic portal consultation booking_`;

    const encodedMessage = encodeURIComponent(formattedText);
    const generatedUrl = `https://wa.me/${whatsappPhone}?text=${encodedMessage}`;
    setWhatsappUrl(generatedUrl);
    setSubmitted(true);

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

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      affiliation: '',
      purpose: 'Academic Consultation',
      preferredDate: '',
      preferredTime: '10:00 AM - 11:00 AM',
      notes: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#081B30]/80 backdrop-blur-md p-3 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FFFFFF] dark:bg-[#0E2A47] text-[#1E1E1E] dark:text-[#F8F7F3] rounded-2xl shadow-2xl border border-[#C8A04D]/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 sm:py-5 bg-[#0E2A47] text-[#F8F7F3] border-b border-[#C8A04D]/30 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#C8A04D]/20 border border-[#C8A04D]/40 text-[#C8A04D]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold">
                Book Academic Consultation
              </h3>
              <p className="text-xs text-[#C8A04D]">
                Schedule a meeting with Prof. Muhammad Sajid
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 md:p-8 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border-2 border-emerald-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                Consultation Request Prepared
              </h4>
              <p className="text-xs sm:text-sm text-[#6B7280] dark:text-gray-300 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#0E2A47] dark:text-[#C8A04D]">{formData.name}</span>. Your request for <span className="font-semibold">{formData.purpose}</span> on <span className="font-semibold">{formData.preferredDate || 'selected date'}</span> ({formData.preferredTime}) has been formatted for WhatsApp.
              </p>
              
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm transition-all shadow-md"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>Open WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-100 dark:bg-[#081B30] hover:bg-[#C8A04D] text-[#0E2A47] dark:text-[#F8F7F3] dark:hover:text-[#0E2A47] font-semibold text-xs transition-all shadow-sm"
                >
                  Done & Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g., Dr. Farhan Ahmed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="e.g., f.ahmed@univ.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    WhatsApp / Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="+92 300 0000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Institution / Affiliation
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="e.g., Qurtuba University"
                      value={formData.affiliation}
                      onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Consultation Category *
                  </label>
                  <select
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                  >
                    <option value="Academic Consultation">Academic Consultation</option>
                    <option value="Research Collaboration">Research Collaboration</option>
                    <option value="Guest Lecture / Keynote">Guest Lecture / Keynote</option>
                    <option value="Student Advisory">Student Advisory & Mentorship</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                  Topic / Meeting Agenda Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Briefly state your consultation topic or research agenda..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors text-sm"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-bold text-sm tracking-wide transition-all shadow-md active:scale-[0.99] cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#C8A04D]" />
                  <span>Send Booking on WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

