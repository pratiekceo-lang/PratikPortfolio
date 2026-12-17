import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tools', href: '#tools' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'services', 'about', 'tools', 'projects', 'process', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300 ${
          isScrolled ? 'py-1' : 'py-2'
        }`}
      >
        <div className="bg-[#244C36] text-white rounded-full px-4 sm:px-6 py-2.5 shadow-xl flex items-center justify-between w-full max-w-4xl border border-[#193A29]/60 backdrop-blur-md">
          {/* Left: Brand Logo & Text */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#F5B900] text-[#193A29] font-black text-sm flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              P
            </div>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-[#F5B900] transition-colors">
              Pratik
            </span>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive ? 'text-[#F5B900] font-semibold' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#F5B900]"></span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Contact Me button & Mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onContactClick}
              className="bg-white text-[#193A29] hover:bg-[#F5B900] font-bold text-xs px-4 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-95 flex items-center gap-1"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#193A29] hidden sm:inline" />
            </button>

            {/* Hamburger menu button on mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden text-white hover:text-[#F5B900] p-1.5 transition-colors focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden animate-fade-in" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="absolute top-20 left-4 right-4 bg-[#244C36] text-white rounded-3xl p-6 shadow-2xl border border-[#193A29]/80 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-[#F5B900] text-[#193A29] font-bold text-xs flex items-center justify-center">
                  P
                </div>
                <span className="font-bold text-white text-base">Pratik</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/70 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 pt-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                      isActive ? 'bg-[#193A29] text-[#F5B900]' : 'text-white/90 hover:bg-white/5'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#F5B900]"></span>}
                  </a>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-white/10">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full bg-[#F5B900] text-[#193A29] font-bold text-sm py-3 rounded-full hover:bg-white transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
