import React from 'react';
import { PROJECTS_DATA, ProjectData } from '../data/portfolioData';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ProjectsSectionProps {
  onViewProject: (project: ProjectData) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onViewProject }) => {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#F8F8F5] relative scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#777777] block mb-2">
            — My Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#252525] tracking-tight">
            Projects <span className="text-[#F5B900] font-serif-italic font-bold">I&apos;ve Created</span>
          </h2>
          <p className="text-base text-[#777777] mt-3 leading-relaxed">
            A selection of websites designed and developed with a focus on design, functionality and user experience.
          </p>
        </div>

        {/* Three Large Project Cards */}
        <div className="space-y-12 sm:space-y-16">
          {PROJECTS_DATA.map((project, index) => (
            <div
              key={project.id}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Screenshot / Mockup Column (Left on even, Right on odd for layout rhythm) */}
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                <div 
                  onClick={() => onViewProject(project)}
                  className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 cursor-pointer relative aspect-video"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle overlay gradient on hover */}
                  <div className="absolute inset-0 bg-[#193A29]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white/95 backdrop-blur-md text-[#244C36] font-bold text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform scale-90 group-hover:scale-100 transition-transform">
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Text / Details Column */}
              <div className={`lg:col-span-5 space-y-4 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'} text-left`}>
                
                {/* Category label */}
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#244C36] bg-[#244C36]/10 px-3.5 py-1 rounded-full">
                  {project.category}
                </span>

                {/* Project Title */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#252525] group-hover:text-[#244C36] transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                  {project.description}
                </p>

                {/* Feature highlight bullets */}
                <div className="pt-2 space-y-1.5">
                  {project.features.slice(0, 2).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-[#252525]">
                      <CheckCircle2 className="w-4 h-4 text-[#F5B900] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* View Project Button */}
                <div className="pt-4">
                  <button
                    onClick={() => onViewProject(project)}
                    className="inline-flex items-center gap-2.5 bg-[#244C36] hover:bg-[#193A29] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-95 group/btn"
                  >
                    <span>View Project</span>
                    <span className="w-6 h-6 rounded-full bg-[#F5B900] text-[#193A29] flex items-center justify-center group-hover/btn:translate-x-1 transition-transform">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
