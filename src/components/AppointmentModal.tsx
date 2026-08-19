import React, { useState } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, Building, CheckCircle2, Sparkles } from 'lucide-react';
import { AppointmentFormData } from '../types';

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

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#081B30]/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FFFFFF] dark:bg-[#0E2A47] text-[#1E1E1E] dark:text-[#F8F7F3] rounded-2xl shadow-2xl border border-[#C8A04D]/40 overflow-hidden my-auto">
        {/* Header */}
        <div className="px-6 py-5 bg-[#0E2A47] text-[#F8F7F3] border-b border-[#C8A04D]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#C8A04D]/20 border border-[#C8A04D]/40 text-[#C8A04D]">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">
                Book Academic Consultation
              </h3>
              <p className="text-xs text-[#C8A04D]">
                Schedule a meeting with Prof. Muhammad Sajid
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#C8A04D]/20 text-[#C8A04D] flex items-center justify-center border-2 border-[#C8A04D]">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif text-2xl font-bold text-[#0E2A47] dark:text-[#F8F7F3]">
                Consultation Requested
              </h4>
              <p className="text-sm text-[#6B7280] dark:text-gray-300 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#0E2A47] dark:text-[#C8A04D]">{formData.name}</span>. Your request for <span className="font-semibold">{formData.purpose}</span> on <span className="font-semibold">{formData.preferredDate || 'your selected date'}</span> has been logged. An email confirmation will be sent shortly to {formData.email}.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-semibold text-sm transition-all shadow-md"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g., Dr. Farhan Ahmed"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      placeholder="e.g., f.ahmed@univ.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Phone / WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="+92 300 0000000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Institution / Affiliation
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="e.g., Department of English, Qurtuba University"
                      value={formData.affiliation}
                      onChange={(e) => setFormData({ ...formData, affiliation: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                    Consultation Category *
                  </label>
                  <select
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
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
                    className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#0E2A47] dark:text-[#C8A04D] mb-1">
                  Topic / Meeting Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Briefly state your consultation topic or agenda..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#F8F7F3] dark:bg-[#081B30] border border-gray-300 dark:border-gray-700 focus:border-[#C8A04D] outline-none transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-bold text-sm tracking-wide transition-all shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-[#C8A04D]" />
                  Confirm Booking Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
