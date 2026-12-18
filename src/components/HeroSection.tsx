import React from 'react';
import { ArrowRight, Code, Sparkles, Check, HeartPulse } from 'lucide-react';

interface HeroSectionProps {
  onViewPortfolio: () => void;
  onHireMe: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onViewPortfolio, onHireMe }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-[#F8F8F5]">
      {/* Subtle background ambient glow */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#F5B900]/10 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#244C36]/5 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Small outlined introduction label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#244C36]/30 bg-[#244C36]/5 text-[#244C36] text-xs sm:text-sm font-bold tracking-wide">
              <span>👋</span>
              <span>Hello There!</span>
            </div>

            {/* Main Heading with Golden-Yellow Italic Highlight */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#252525] tracking-tight leading-[1.12]">
              I&apos;m Pratik, <br />
              <span className="text-[#F5B900] font-serif-italic font-bold tracking-normal inline-block hover:scale-[1.02] transition-transform">
                Web Designer
              </span>{' '}
              & <br />
              Developer.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#777777] max-w-xl leading-relaxed font-normal">
              I design and develop modern, professional websites that help clinics and businesses build trust, attract customers and grow online.
            </p>

            {/* Two CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Button 1: Forest Green with Yellow Circular Arrow Accent */}
              <button
                onClick={onViewPortfolio}
                className="group inline-flex items-center gap-3 bg-[#244C36] hover:bg-[#193A29] text-white font-bold text-sm sm:text-base pl-6 pr-2.5 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95"
              >
                <span>View My Portfolio</span>
                <span className="w-8 h-8 rounded-full bg-[#F5B900] text-[#193A29] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              {/* Button 2: White with thin dark border */}
              <button
                onClick={onHireMe}
                className="inline-flex items-center justify-center bg-white hover:bg-[#F1F2F1] text-[#252525] border border-[#252525]/25 font-bold text-sm sm:text-base px-7 py-3 rounded-full transition-all duration-200 active:scale-95 hover:border-[#252525]/50 shadow-sm"
              >
                Hire Me
              </button>
            </div>

            {/* Specialization trust highlights */}
            <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#777777] font-medium border-t border-slate-200/80">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#244C36]" /> Dental & Healthcare Focus
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#244C36]" /> India & USA Clients
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#244C36]" /> High-Conversion UI/UX
              </span>
            </div>

          </div>

          {/* RIGHT COLUMN: Portrait, Yellow Circle, Floating Pills, Rotating Badge */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-72 sm:w-88 md:w-96 aspect-square flex items-center justify-center">

              {/* Large Golden-Yellow Abstract Circle behind the portrait */}
              <div className="absolute inset-0 bg-[#F5B900] rounded-full scale-95 shadow-2xl transition-transform duration-500"></div>

              {/* Subtle decorative outer dashed ring */}
              <div className="absolute -inset-4 sm:-inset-6 border border-dashed border-[#244C36]/25 rounded-full pointer-events-none animate-spin-slow"></div>

              {/* Decorative curved SVG lines and accent arrow */}
              <svg 
                className="absolute -top-6 -right-6 w-20 h-20 text-[#244C36]/30 pointer-events-none" 
                viewBox="0 0 100 100" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <path d="M10 80 Q 50 10 90 40" strokeLinecap="round" strokeDasharray="4 4" />
                <path d="M85 30 L90 40 L80 45" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              {/* Professional Portrait Photograph */}
              <div className="relative w-[90%] h-[90%] rounded-full overflow-hidden border-4 border-white shadow-xl z-10 bg-[#E8DDD4]">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_12.00.07_PM_1450319b.jpeg"
                  alt="Pratik — Web Designer & Developer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[center_15%] hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Pill Label 1: Web Developer (Top-Left) */}
              <div className="absolute -top-2 -left-4 sm:-left-8 z-20 bg-white/95 backdrop-blur-md text-[#252525] border border-slate-200/80 px-4 py-2 rounded-full shadow-lg text-xs sm:text-sm font-bold flex items-center gap-2 animate-float">
                <span className="w-2 h-2 rounded-full bg-[#244C36]"></span>
                <Code className="w-3.5 h-3.5 text-[#244C36]" />
                <span>Web Developer</span>
              </div>

              {/* Floating Pill Label 2: UI/UX Designer (Bottom-Left) */}
              <div className="absolute bottom-6 -left-4 sm:-left-10 z-20 bg-white/95 backdrop-blur-md text-[#252525] border border-slate-200/80 px-4 py-2 rounded-full shadow-lg text-xs sm:text-sm font-bold flex items-center gap-2 animate-float-delayed">
                <span className="w-2 h-2 rounded-full bg-[#F5B900]"></span>
                <Sparkles className="w-3.5 h-3.5 text-[#F5B900]" />
                <span>UI/UX Designer</span>
              </div>

              {/* Floating Pill Label 3: Website Specialist (Top-Right) */}
              <div className="absolute top-12 -right-4 sm:-right-8 z-20 bg-[#244C36] text-white px-4 py-2 rounded-full shadow-lg text-xs sm:text-sm font-bold flex items-center gap-2 animate-float">
                <HeartPulse className="w-3.5 h-3.5 text-[#F5B900]" />
                <span>Website Specialist</span>
              </div>

              {/* Circular Decorative Badge: "LET'S BUILD SOMETHING" */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 z-30 w-24 h-24 sm:w-28 sm:h-28">
                <div className="relative w-full h-full flex items-center justify-center animate-spin-slow">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <defs>
                      <path
                        id="circlePath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      />
                    </defs>
                    <text className="text-[9px] font-black uppercase tracking-[2.6px] fill-[#193A29]">
                      <textPath href="#circlePath" startOffset="0%">
                        LET&apos;S BUILD SOMETHING • LET&apos;S BUILD •
                      </textPath>
                    </text>
                  </svg>
                  {/* Center Star in Badge */}
                  <div className="absolute w-10 h-10 rounded-full bg-[#244C36] text-[#F5B900] flex items-center justify-center shadow-md">
                    <span className="text-base font-black">✳</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
