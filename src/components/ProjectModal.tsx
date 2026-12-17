import React from 'react';
import { ProjectData } from '../data/portfolioData';
import { X, CheckCircle2, ArrowRight, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onInquire: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onInquire }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#244C36] bg-[#244C36]/10 px-3 py-1 rounded-full">
              {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project modal"
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525] tracking-tight">
              {project.title}
            </h2>
            <p className="text-base text-[#777777] mt-1 font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Project Showcase Mockup Image */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-md">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover max-h-[420px]"
            />
          </div>

          {/* Overview */}
          <div className="bg-[#F8F8F5] p-5 rounded-2xl border border-slate-200/60">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#244C36] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#F5B900]" /> Project Objective & Strategy
            </h4>
            <p className="text-[#252525] text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Grid: Key Features & Deliverables */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#252525] uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#244C36]" /> Key Features Built
              </h4>
              <ul className="space-y-2">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#777777]">
                    <CheckCircle2 className="w-4 h-4 text-[#F5B900] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#252525] uppercase tracking-wider flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-[#244C36]" /> Deliverables Included
              </h4>
              <ul className="space-y-2">
                {project.deliverables.map((deliv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#777777]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#244C36] mt-2 shrink-0"></span>
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Key highlights tags */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 items-center">
            <span className="text-xs font-semibold text-slate-400">Highlights:</span>
            {project.keyHighlights.map((hl, i) => (
              <span key={i} className="text-xs font-semibold text-[#193A29] bg-[#F5B900]/20 px-3 py-1 rounded-full">
                {hl}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-[#777777]">
              Need a similar website for your clinic or practice?
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-2.5 rounded-full border border-slate-300 text-xs font-semibold text-[#252525] hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onInquire(project.title);
                  onClose();
                }}
                className="w-1/2 sm:w-auto px-6 py-2.5 rounded-full bg-[#244C36] text-white hover:bg-[#193A29] text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
              >
                <span>Inquire About This</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F5B900]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
