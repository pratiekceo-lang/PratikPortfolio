import React from 'react';
import { PROCESS_DATA } from '../data/portfolioData';
import { Compass, PenTool, Code, Rocket, Check } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const getProcessIcon = (step: string) => {
    switch (step) {
      case '01':
        return <Compass className="w-5 h-5 text-[#244C36]" />;
      case '02':
        return <PenTool className="w-5 h-5 text-[#244C36]" />;
      case '03':
        return <Code className="w-5 h-5 text-[#244C36]" />;
      case '04':
        return <Rocket className="w-5 h-5 text-[#244C36]" />;
      default:
        return <Compass className="w-5 h-5 text-[#244C36]" />;
    }
  };

  return (
    <section id="process" className="py-24 sm:py-32 bg-white relative scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#777777] block mb-2">
            — My Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#252525] tracking-tight">
            How I <span className="text-[#F5B900] font-serif-italic font-bold">Bring Ideas</span> to Life
          </h2>
          <p className="text-base text-[#777777] mt-3 leading-relaxed">
            A structured, collaborative approach to ensure your website launches on time, looks stunning, and achieves your business goals.
          </p>
        </div>

        {/* Four Process Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_DATA.map((item) => (
            <div
              key={item.step}
              className="bg-[#F8F8F5] rounded-3xl p-7 flex flex-col justify-between border border-slate-200/60 hover:border-[#F5B900]/50 hover:shadow-xl transition-all duration-300 group relative"
            >
              <div>
                {/* Top: Step Number & Icon */}
                <div className="flex items-center justify-between mb-6">
                  {/* Golden-Yellow Number Highlight */}
                  <span className="text-3xl sm:text-4xl font-black text-[#F5B900] tracking-tight">
                    {item.step}
                  </span>

                  {/* Minimal Icon inside light circle */}
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm group-hover:bg-[#F5B900] transition-colors">
                    {getProcessIcon(item.step)}
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-xl font-bold text-[#252525] mb-2 group-hover:text-[#244C36] transition-colors">
                  {item.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs sm:text-sm text-[#777777] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Sub-steps checklist */}
              <div className="pt-4 border-t border-slate-200/50 space-y-1.5">
                {item.details.slice(0, 2).map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-xs text-[#252525]">
                    <Check className="w-3.5 h-3.5 text-[#244C36] shrink-0 mt-0.5" />
                    <span className="leading-tight">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
