import React from 'react';
import { SERVICES_DATA, ServiceData } from '../data/portfolioData';
import { Globe, Code2, Stethoscope, ArrowRight, ArrowUpRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (service: ServiceData) => void;
  onViewAllClick: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onViewAllClick }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'browser':
        return <Globe className="w-6 h-6 text-[#244C36]" />;
      case 'code':
        return <Code2 className="w-6 h-6 text-[#244C36]" />;
      case 'medical':
        return <Stethoscope className="w-6 h-6 text-[#244C36]" />;
      default:
        return <Globe className="w-6 h-6 text-[#244C36]" />;
    }
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-white relative scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#777777] block mb-2">
              — Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#252525] tracking-tight">
              <span className="text-[#F5B900] font-serif-italic font-bold">Services</span> I Provide
            </h2>
          </div>

          <button
            onClick={onViewAllClick}
            className="self-start md:self-end inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#244C36] hover:text-[#193A29] px-5 py-2.5 rounded-full border border-[#244C36]/20 hover:border-[#244C36] hover:bg-[#244C36]/5 transition-all group"
          >
            <span>View All Services</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Three Service Cards in One Horizontal Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => onSelectService(service)}
              className="bg-[#F1F2F1] rounded-3xl p-8 sm:p-9 flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-slate-200/80 cursor-pointer group relative"
            >
              <div>
                {/* Small circular icon background */}
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-sm mb-6 group-hover:bg-[#F5B900] transition-colors duration-300">
                  <div className="group-hover:scale-110 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                {/* Dark heading */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#252525] mb-3 group-hover:text-[#244C36] transition-colors">
                  {service.title}
                </h3>

                {/* Grey description */}
                <p className="text-sm text-[#777777] leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>
              </div>

              {/* Learn More link with yellow arrow */}
              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-sm font-bold text-[#244C36] group-hover:text-[#193A29] inline-flex items-center gap-2">
                  <span>Learn More</span>
                  <span className="w-6 h-6 rounded-full bg-[#F5B900] text-[#193A29] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </span>

                <span className="text-xs font-semibold text-slate-400">
                  {service.timeline}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
