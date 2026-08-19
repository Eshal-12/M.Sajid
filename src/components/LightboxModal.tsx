import React, { useEffect } from 'react';
import { X, ZoomIn, Download, ExternalLink } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  subtitle?: string;
  caption?: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  imageSrc,
  title,
  subtitle,
  caption
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#081B30]/90 backdrop-blur-md p-4 md:p-8 animate-lightbox"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl w-full bg-[#FFFFFF] dark:bg-[#0E2A47] rounded-xl shadow-2xl overflow-hidden border border-[#C8A04D]/30 flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#0E2A47]/80 hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] transition-all duration-200 shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Container */}
        <div className="md:w-3/5 bg-[#081B30] flex items-center justify-center p-4 min-h-[280px]">
          <img
            src={imageSrc}
            alt={title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Content Container */}
        <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between bg-[#F8F7F3] dark:bg-[#091726] border-t md:border-t-0 md:border-l border-[#C8A04D]/20 overflow-y-auto">
          <div>
            <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#C8A04D]/15 text-[#0E2A47] dark:text-[#C8A04D] border border-[#C8A04D]/30 mb-3">
              Official Document / Asset
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-[#0E2A47] dark:text-[#F8F7F3] mb-2 leading-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-sm font-semibold text-[#C8A04D] mb-4">
                {subtitle}
              </p>
            )}
            {caption && (
              <p className="text-sm text-[#1E1E1E]/80 dark:text-[#F8F7F3]/80 leading-relaxed font-sans mt-2">
                {caption}
              </p>
            )}
          </div>

          <div className="pt-6 border-t border-[#C8A04D]/20 mt-6 flex flex-col gap-3">
            <a
              href={imageSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0E2A47] hover:bg-[#C8A04D] text-[#F8F7F3] hover:text-[#0E2A47] font-medium text-sm transition-all duration-200 shadow-sm"
            >
              <ExternalLink className="w-4 h-4" />
              View Full Resolution
            </a>
            <p className="text-xs text-center text-[#6B7280] dark:text-gray-400">
              Verified Academic Archive Certificate
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
