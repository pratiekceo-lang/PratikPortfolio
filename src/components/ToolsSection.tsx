import React, { useState } from 'react';
import { TOOLS_DATA, ToolItem } from '../data/portfolioData';
import { ToolIcon } from './ToolIcons';

export const ToolsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredTool, setHoveredTool] = useState<ToolItem | null>(null);

  const categories = ['All', 'Design', 'Frontend', 'Workflow', 'Infrastructure'];

  const filteredTools = activeCategory === 'All'
    ? TOOLS_DATA
    : TOOLS_DATA.filter((tool) => tool.category === activeCategory);

  return (
    <section id="tools" className="py-24 sm:py-32 bg-white relative scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Centered Heading */}
        <div className="max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#777777] block mb-2">
            — My Favorite Tools
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#252525] tracking-tight leading-tight">
            <span className="text-[#F5B900] font-serif-italic font-bold">Exploring the Tools</span> Behind My Designs
          </h2>
          <p className="text-sm sm:text-base text-[#777777] mt-4 font-normal">
            Handcrafted with modern design systems, clean code standards, and production-grade tools.
          </p>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-bold px-4 py-1.5 rounded-full transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#244C36] text-white shadow-sm'
                    : 'bg-[#F1F2F1] text-[#777777] hover:text-[#252525]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Circular Tool Icon Displays (8 tools) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
          {filteredTools.map((tool) => (
            <div
              key={tool.name}
              onMouseEnter={() => setHoveredTool(tool)}
              onMouseLeave={() => setHoveredTool(null)}
              className="flex flex-col items-center group w-full"
            >
              {/* Circular Icon Container */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#F1F2F1] group-hover:bg-[#F5B900]/15 flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg border border-transparent group-hover:border-[#F5B900]/30 relative cursor-pointer">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  <ToolIcon iconKey={tool.iconKey} className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>
              </div>

              {/* Tool Name & Role */}
              <h4 className="font-bold text-sm sm:text-base text-[#252525] mt-4 group-hover:text-[#244C36] transition-colors">
                {tool.name}
              </h4>
              <p className="text-xs text-[#777777] mt-0.5 text-center max-w-[150px]">
                {tool.role}
              </p>
            </div>
          ))}
        </div>

        {/* Dynamic Tooltip / Insight Bar */}
        <div className="mt-12 max-w-md mx-auto h-8 flex items-center justify-center text-xs text-[#777777]">
          {hoveredTool ? (
            <span className="font-semibold text-[#244C36] animate-fade-in">
              Using {hoveredTool.name} for {hoveredTool.role.toLowerCase()}
            </span>
          ) : (
            <span className="text-slate-400">
              Hover over any tool to see how it powers client website builds
            </span>
          )}
        </div>

      </div>
    </section>
  );
};
