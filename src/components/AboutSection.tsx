import React from 'react';
import { Layout, Code2, Sparkles } from 'lucide-react';

interface AboutSectionProps {
  onDownloadCv?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = () => {
  const floatingSkills = [
    { name: 'Web Design', pos: '-top-3 left-4 sm:-top-5 sm:left-2' },
    { name: 'UI/UX Design', pos: 'top-16 -left-6 sm:top-14 sm:-left-10' },
    { name: 'React Development', pos: 'bottom-16 -left-6 sm:bottom-12 sm:-left-12' },
    { name: 'Responsive Design', pos: '-bottom-3 left-8 sm:-bottom-5 sm:left-6' },
    { name: 'SEO', pos: '-top-2 right-6 sm:-top-4 sm:right-6' },
    { name: 'Website Development', pos: 'bottom-20 -right-6 sm:bottom-16 sm:-right-10' },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#244C36] text-white relative overflow-hidden scroll-mt-28">
      {/* Decorative background circle */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-[#193A29] rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* LEFT SIDE: Portrait inside large yellow circular background + floating skill labels */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="relative w-64 sm:w-80 md:w-88 aspect-square flex items-center justify-center">
              
              {/* Large Yellow Circular Background */}
              <div className="absolute inset-0 bg-[#F5B900] rounded-full scale-95 shadow-2xl"></div>

              {/* Dashed outer orbit ring */}
              <div className="absolute -inset-5 border border-dashed border-white/20 rounded-full pointer-events-none animate-spin-slow"></div>

              {/* Professional portrait inside circle */}
              <div className="relative w-[90%] h-[90%] rounded-full overflow-hidden border-4 border-[#193A29] shadow-inner bg-[#193A29]">
                <img
                  src="/assets/aistudio/Gemini_Generated_Image_da3a7ce516f81d9c_48c7aa6f.png"
                  alt="Pratik working at design workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[38%_35%] hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Floating Skill Labels surrounding portrait */}
              {floatingSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  className={`absolute ${skill.pos} z-20 bg-[#193A29]/95 text-white border border-white/15 px-3 py-1.5 rounded-full shadow-lg text-xs font-semibold whitespace-nowrap hover:bg-[#F5B900] hover:text-[#193A29] hover:border-transparent transition-all duration-300 ${
                    index % 2 === 0 ? 'animate-float' : 'animate-float-delayed'
                  }`}
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F5B900] mr-1.5 align-middle"></span>
                  {skill.name}
                </div>
              ))}

            </div>
          </div>

          {/* RIGHT SIDE: Content, Highlights, CV Button & Signature */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 order-1 lg:order-2 text-left">
            
            {/* Small yellow label */}
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5B900] block">
              — About Me
            </span>

            {/* Heading with Golden Yellow Italic Highlight */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Who is <span className="text-[#F5B900] font-serif-italic font-bold">Pratik</span>?
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/85 leading-relaxed font-normal">
              I&apos;m a freelance Web Designer and Developer passionate about creating digital experiences that combine beautiful design with practical functionality. I focus on building professional websites that help businesses establish credibility and connect with more customers.
            </p>

            {/* Three Information Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              
              <div className="bg-[#193A29] p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#F5B900]/50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#244C36] flex items-center justify-center text-[#F5B900] mb-3">
                  <Layout className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1">Web Design</h4>
                <p className="text-xs text-white/70">Creative layouts & user-first interfaces.</p>
              </div>

              <div className="bg-[#193A29] p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#F5B900]/50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#244C36] flex items-center justify-center text-[#F5B900] mb-3">
                  <Code2 className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1">Development</h4>
                <p className="text-xs text-white/70">Modern websites built for speed and reliability.</p>
              </div>

              <div className="bg-[#193A29] p-4 sm:p-5 rounded-2xl border border-white/10 hover:border-[#F5B900]/50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-[#244C36] flex items-center justify-center text-[#F5B900] mb-3">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white mb-1">UI/UX</h4>
                <p className="text-xs text-white/70">User-focused design that guides conversions.</p>
              </div>

            </div>

            {/* Decorative Signature */}
            <div className="flex items-center justify-end gap-6 pt-4 border-t border-white/15">
              {/* Decorative signature text */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/60 uppercase tracking-widest font-semibold">Designer & Developer:</span>
                <span className="font-signature text-3xl sm:text-4xl text-[#F5B900] tracking-wider select-none transform -rotate-3">
                  Pratik
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
