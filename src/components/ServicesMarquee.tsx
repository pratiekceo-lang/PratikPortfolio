import React from 'react';

export const ServicesMarquee: React.FC = () => {
  const items = [
    'Website Design',
    'Business Websites',
    'Dental Websites',
    'Landing Pages',
    'Responsive Development',
  ];

  return (
    <div className="relative w-full bg-[#F5B900] text-[#193A29] py-3.5 sm:py-4 overflow-hidden border-y border-[#193A29]/15 select-none shadow-sm z-20">
      <div className="animate-marquee flex items-center gap-8 sm:gap-12 whitespace-nowrap">
        {/* Render repeated items for infinite seamless scroll */}
        {[...items, ...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 sm:gap-12 text-sm sm:text-base font-extrabold uppercase tracking-wider">
            <span>{text}</span>
            <span className="text-[#193A29] text-base sm:text-lg select-none">✳</span>
          </div>
        ))}
      </div>
    </div>
  );
};
