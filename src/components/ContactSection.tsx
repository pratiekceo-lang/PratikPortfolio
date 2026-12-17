import React, { useState } from 'react';
import { Mail, MessageCircle, Send, CheckCircle2, Copy, Check, ArrowRight, Linkedin, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { validateContactForm, ContactFormData } from '../utils/portfolio-logic';

interface ContactSectionProps {
  initialDetails?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialDetails = '' }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    businessName: '',
    projectDetails: initialDetails,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync initialDetails if passed from project or service inquiry
  React.useEffect(() => {
    if (initialDetails) {
      setFormData((prev) => ({
        ...prev,
        projectDetails: initialDetails,
      }));
    }
  }, [initialDetails]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    // Simulate swift submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi Pratik! I'm interested in discussing a website development project for ${formData.businessName || 'my business'}. My name is ${formData.fullName || ''}.`
    );
    window.open(`https://wa.me/${CONTACT_INFO.whatsappLinkNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#244C36] text-white relative overflow-hidden scroll-mt-28">
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#193A29] rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F5B900]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B900] block mb-2">
            — Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Let&apos;s Build Something <span className="text-[#F5B900] font-serif-italic font-bold">Great Together</span>.
          </h2>
          <p className="text-base sm:text-lg text-white/85 mt-4 leading-relaxed font-normal">
            Have a project in mind? Let&apos;s discuss how a professional website can help your business grow.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Contact Options & Socials */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Direct Channels & Inquiry
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Whether you run a dental clinic in India or a business in the USA, I am available to answer your questions and plan your digital presence.
              </p>
            </div>

            {/* Direct Option 1: WhatsApp */}
            <div 
              onClick={openWhatsApp}
              className="bg-[#193A29] p-5 rounded-2xl border border-white/10 hover:border-[#F5B900]/60 transition-all cursor-pointer group flex items-start gap-4 shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#244C36] text-[#25D366] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-inner">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-[#F5B900] uppercase tracking-wider">Fastest Response</div>
                <div className="text-base font-bold text-white group-hover:text-[#F5B900] transition-colors">Chat on WhatsApp</div>
                <div className="text-xs text-white/70 mt-0.5">{CONTACT_INFO.whatsappDisplay}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all self-center" />
            </div>

            {/* Direct Option 2: Email */}
            <div className="bg-[#193A29] p-5 rounded-2xl border border-white/10 hover:border-[#F5B900]/60 transition-all group flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#244C36] text-[#F5B900] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-inner">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-bold text-[#F5B900] uppercase tracking-wider">Email Inquiry</div>
                <a 
                  href={`mailto:${CONTACT_INFO.email}`} 
                  className="text-base font-bold text-white hover:text-[#F5B900] transition-colors block"
                >
                  {CONTACT_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white mt-1"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F5B900]" />
                      <span className="text-[#F5B900] font-semibold">Email copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Media Links */}
            <div>
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest block mb-3">
                Professional Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-[#193A29] border border-white/10 flex items-center justify-center text-white hover:bg-[#F5B900] hover:text-[#193A29] hover:border-transparent transition-all shadow-sm"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-[#193A29] border border-white/10 flex items-center justify-center text-white hover:bg-[#F5B900] hover:text-[#193A29] hover:border-transparent transition-all shadow-sm"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Response Time Guarantee */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#F5B900] animate-pulse"></span>
              <span>Typically replies within 12–24 business hours.</span>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#193A29] rounded-3xl p-7 sm:p-10 border border-white/15 shadow-2xl">
              
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#F5B900] text-[#193A29] flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Thank You, {formData.fullName}!</h3>
                  <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                    Your message regarding <strong>{formData.businessName}</strong> has been received. Pratik will review your project details and reach back out to you at <strong>{formData.email}</strong> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ fullName: '', email: '', businessName: '', projectDetails: '' });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-white text-[#193A29] text-xs font-bold hover:bg-[#F5B900] transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
                  
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-white/90 mb-1.5">
                      Full Name <span className="text-[#F5B900]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Dr. Vivek Sharma"
                      className={`w-full bg-[#244C36] text-white px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.fullName ? 'border-red-400 bg-red-950/20' : 'border-white/20 focus:border-[#F5B900]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-300 mt-1 font-medium">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-white/90 mb-1.5">
                      Email Address <span className="text-[#F5B900]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. doctor@clinic.com"
                      className={`w-full bg-[#244C36] text-white px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.email ? 'border-red-400 bg-red-950/20' : 'border-white/20 focus:border-[#F5B900]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-300 mt-1 font-medium">{errors.email}</p>
                    )}
                  </div>

                  {/* Business Name */}
                  <div>
                    <label htmlFor="businessName" className="block text-xs font-bold uppercase tracking-wider text-white/90 mb-1.5">
                      Business or Clinic Name <span className="text-[#F5B900]">*</span>
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      value={formData.businessName}
                      onChange={handleChange}
                      placeholder="e.g. Allwani Dental Care"
                      className={`w-full bg-[#244C36] text-white px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.businessName ? 'border-red-400 bg-red-950/20' : 'border-white/20 focus:border-[#F5B900]'
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-xs text-red-300 mt-1 font-medium">{errors.businessName}</p>
                    )}
                  </div>

                  {/* Project Details */}
                  <div>
                    <label htmlFor="projectDetails" className="block text-xs font-bold uppercase tracking-wider text-white/90 mb-1.5">
                      Project Details <span className="text-[#F5B900]">*</span>
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={formData.projectDetails}
                      onChange={handleChange}
                      placeholder="Tell me about your website goals, timeline, and any specific requirements..."
                      className={`w-full bg-[#244C36] text-white px-4 py-3 rounded-xl border text-sm focus:outline-none transition-colors ${
                        errors.projectDetails ? 'border-red-400 bg-red-950/20' : 'border-white/20 focus:border-[#F5B900]'
                      }`}
                    ></textarea>
                    {errors.projectDetails && (
                      <p className="text-xs text-red-300 mt-1 font-medium">{errors.projectDetails}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#F5B900] hover:bg-white text-[#193A29] font-bold text-sm sm:text-base py-3.5 px-6 rounded-full transition-all duration-200 active:scale-98 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <span>Sending Message...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#193A29]" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-white/50 text-center">
                    No spam. Your contact details remain confidential and are only used to respond to your project request.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
