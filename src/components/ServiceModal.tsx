import React from 'react';
import { ServiceData } from '../data/portfolioData';
import { X, CheckCircle2, ArrowRight, Clock, Layers } from 'lucide-react';

interface ServiceModalProps {
  service: ServiceData | null;
  onClose: () => void;
  onSelectService: (serviceTitle: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, onSelectService }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#244C36] bg-[#244C36]/10 px-3 py-1 rounded-full">
              Service Overview
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close service modal"
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525] tracking-tight">
              {service.title}
            </h2>
            <p className="text-sm sm:text-base text-[#777777] mt-2 leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="flex items-center gap-6 p-4 rounded-2xl bg-[#F8F8F5] border border-slate-200/60 text-xs sm:text-sm font-semibold text-[#252525]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F5B900]" />
              <span>Est. Timeline: <strong className="text-[#244C36]">{service.timeline}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#F5B900]" />
              <span>Tailored to Your Practice</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#252525] uppercase tracking-wider">
              What Is Included:
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {service.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252525]">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B900] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#252525] uppercase tracking-wider">
              Core Deliverables:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#777777] bg-[#F1F2F1] p-3 rounded-xl">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#244C36]"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-slate-300 text-xs font-semibold text-[#252525] hover:bg-slate-50 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => {
                onSelectService(service.title);
                onClose();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#244C36] text-white hover:bg-[#193A29] text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
            >
              <span>Book / Inquire for {service.title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F5B900]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
