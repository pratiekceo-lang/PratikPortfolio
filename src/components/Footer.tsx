import React from 'react';
import { ArrowUp, Linkedin, Instagram, MessageCircle, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tools', href: '#tools' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#193A29] text-white pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start">
          
          {/* Brand Info (col-span-5) */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#F5B900] text-[#193A29] font-black text-sm flex items-center justify-center shadow-sm">
                P
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Pratik
              </span>
            </div>

            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Freelance Web Designer & Developer crafting bespoke, high-converting digital experiences for dental clinics, healthcare practices, and businesses across India and the USA.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pratik on LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5B900] hover:text-[#193A29] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pratik on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5B900] hover:text-[#193A29] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label="Email Pratik"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5B900] hover:text-[#193A29] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappLinkNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Pratik"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F5B900] hover:text-[#193A29] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links (col-span-4) */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5B900] mb-4">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-white/80">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-[#F5B900] transition-colors py-0.5"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Consultation & Office (col-span-3) */}
          <div className="md:col-span-3 text-left space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F5B900]">
              Working With
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Dental Clinics · Healthcare Doctors · Orthodontists · Small & Medium Businesses
            </p>
            <div className="pt-2 text-xs text-white/80">
              <div>Timezones: IST (India) & EST/PST (USA)</div>
              <div className="text-[#F5B900] font-semibold mt-1">Available for Q1/Q2 Projects</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div>
            © 2026 Pratik. All Rights Reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-white hover:text-[#F5B900] transition-colors group cursor-pointer"
          >
            <span>Back to Top</span>
            <div className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#F5B900] group-hover:text-[#193A29] flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
};
