import React from 'react';
import { X, Printer, Download, Mail, ExternalLink, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 relative my-auto print:max-h-none print:shadow-none print:border-none print:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-6 py-4 border-b border-slate-100 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F5B900]"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#244C36]">
              Curriculum Vitae — Pratik
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F1F2F1] hover:bg-[#F5B900]/20 text-[#252525] text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-[#244C36]" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close CV modal"
              className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Document */}
        <div className="p-8 sm:p-10 space-y-8 print:p-0">
          {/* Top CV Header */}
          <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5B900] bg-[#244C36] px-3 py-1 rounded-full">
                Freelance Professional
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#252525] mt-2">
                Pratik
              </h1>
              <p className="text-base font-semibold text-[#244C36] mt-0.5">
                Web Designer & Developer
              </p>
            </div>
            <div className="text-xs sm:text-sm text-[#777777] space-y-1 sm:text-right">
              <div>{CONTACT_INFO.email}</div>
              <div>{CONTACT_INFO.location}</div>
              <div className="text-[#244C36] font-semibold">{CONTACT_INFO.availability}</div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#244C36] border-b border-slate-100 pb-1 mb-3">
              Professional Summary
            </h3>
            <p className="text-sm text-[#252525] leading-relaxed">
              Freelance Web Designer and Developer passionate about creating digital experiences that combine beautiful design with practical functionality. Specializing in high-converting, responsive websites tailored for dental clinics, healthcare professionals, and small-to-medium businesses across India and the United States. Dedicated to clean architecture, intuitive UX, and measurable client results.
            </p>
          </div>

          {/* Core Specializations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#244C36] border-b border-slate-100 pb-1 mb-3">
              Core Specializations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-[#F8F8F5] p-3.5 rounded-2xl border border-slate-200/60">
                <h4 className="font-bold text-xs text-[#244C36] uppercase tracking-wide">Web Design</h4>
                <p className="text-xs text-[#777777] mt-1">Creative, bespoke UI wireframes & user-centered layouts in Figma.</p>
              </div>
              <div className="bg-[#F8F8F5] p-3.5 rounded-2xl border border-slate-200/60">
                <h4 className="font-bold text-xs text-[#244C36] uppercase tracking-wide">Frontend Development</h4>
                <p className="text-xs text-[#777777] mt-1">Modern React, TypeScript, and Tailwind CSS responsive implementations.</p>
              </div>
              <div className="bg-[#F8F8F5] p-3.5 rounded-2xl border border-slate-200/60">
                <h4 className="font-bold text-xs text-[#244C36] uppercase tracking-wide">Dental & Clinic Web</h4>
                <p className="text-xs text-[#777777] mt-1">Patient appointment booking, trust architectures, and healthcare layouts.</p>
              </div>
            </div>
          </div>

          {/* Technical Skills & Tools */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#244C36] border-b border-slate-100 pb-1 mb-3">
              Tools & Technologies
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                'Figma',
                'React',
                'TypeScript',
                'Tailwind CSS',
                'Next.js / Vite',
                'HTML5 / Semantic CSS',
                'Git & GitHub',
                'Visual Studio Code',
                'Supabase',
                'Vercel',
                'SEO & Core Web Vitals',
                'Accessibility (WCAG AA)'
              ].map((skill, idx) => (
                <span key={idx} className="bg-[#F1F2F1] text-[#252525] font-medium px-3 py-1 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Key Portfolio Works */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#244C36] border-b border-slate-100 pb-1 mb-3">
              Featured Case Studies
            </h3>
            <div className="space-y-3">
              <div className="border border-slate-200 rounded-xl p-3.5">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-[#252525]">Dr. Allwani&apos;s Dental Clinic</h4>
                  <span className="text-xs font-semibold text-[#244C36] bg-[#244C36]/10 px-2 py-0.5 rounded">Dental Web</span>
                </div>
                <p className="text-xs text-[#777777] mt-1">
                  Custom dental clinic website built for patient trust, mobile appointment enquiries, treatment showcases, and doctor credibility.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-3.5">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-[#252525]">Dental Healthcare Website</h4>
                  <span className="text-xs font-semibold text-[#244C36] bg-[#244C36]/10 px-2 py-0.5 rounded">Healthcare Web</span>
                </div>
                <p className="text-xs text-[#777777] mt-1">
                  Modern and responsive digital experience for dental professionals featuring smile makeover showcases and virtual booking.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-3.5">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-[#252525]">Business Website</h4>
                  <span className="text-xs font-semibold text-[#244C36] bg-[#244C36]/10 px-2 py-0.5 rounded">Corporate Web</span>
                </div>
                <p className="text-xs text-[#777777] mt-1">
                  Professional corporate website designed to improve business credibility, online presence, and client acquisition.
                </p>
              </div>
            </div>
          </div>

          {/* Signature */}
          <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
            <div className="text-xs text-[#777777]">
              Available for freelance engagements & contract web projects.
            </div>
            <div className="text-right">
              <span className="font-signature text-2xl text-[#244C36]">Pratik</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
