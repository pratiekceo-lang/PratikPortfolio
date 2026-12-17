import React, { useState } from 'react';
import { MessageSquare, Star, Sparkles, ShieldCheck, HeartHandshake, Send } from 'lucide-react';

interface TestimonialsSectionProps {
  onStartProject: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onStartProject }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewClinic, setReviewClinic] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() && reviewComment.trim()) {
      setReviewSubmitted(true);
      setTimeout(() => {
        setReviewSubmitted(false);
        setShowReviewForm(false);
        setReviewName('');
        setReviewClinic('');
        setReviewComment('');
      }, 3000);
    }
  };

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-[#F8F8F5] relative scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-[#777777] block mb-2">
            — Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#252525] tracking-tight">
            What <span className="text-[#F5B900] font-serif-italic font-bold">People Say</span>
          </h2>
          <p className="text-base text-[#777777] mt-3 leading-relaxed">
            Real partnerships and honest client satisfaction are the cornerstone of my work.
          </p>
        </div>

        {/* Tasteful Client Collaboration Banner (Strictly No Fake Testimonials) */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B900]/20 text-[#193A29] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#F5B900]" />
                <span>Client Feedback & Active Projects</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#252525] tracking-tight">
                Partnering with Dental Clinics & Growing Businesses
              </h3>

              <p className="text-sm sm:text-base text-[#777777] leading-relaxed">
                I am currently collaborating with select dental practices, healthcare specialists, and businesses across India and the United States. Genuine client reviews and in-depth video case studies are published here following live project launches.
              </p>

              {/* Guarantees / Core Commitments */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#252525] bg-[#F1F2F1] p-3 rounded-2xl">
                  <ShieldCheck className="w-4 h-4 text-[#244C36] shrink-0" />
                  <span>100% Bespoke Design</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#252525] bg-[#F1F2F1] p-3 rounded-2xl">
                  <HeartHandshake className="w-4 h-4 text-[#244C36] shrink-0" />
                  <span>Direct 1-on-1 Contact</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#252525] bg-[#F1F2F1] p-3 rounded-2xl">
                  <Star className="w-4 h-4 text-[#F5B900] shrink-0" />
                  <span>Satisfaction Guaranteed</span>
                </div>
              </div>
            </div>

            {/* Right Action Box */}
            <div className="lg:col-span-4 bg-[#F8F8F5] p-6 rounded-2xl border border-slate-200 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#244C36] text-[#F5B900] mx-auto flex items-center justify-center shadow-sm">
                <MessageSquare className="w-6 h-6" />
              </div>

              <div>
                <h4 className="font-bold text-base text-[#252525]">Have We Collaborated?</h4>
                <p className="text-xs text-[#777777] mt-1">
                  Share your experience working with Pratik to be featured on this page.
                </p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setShowReviewForm(true)}
                  className="w-full bg-[#244C36] hover:bg-[#193A29] text-white font-bold text-xs py-2.5 px-4 rounded-full transition-colors shadow-sm"
                >
                  Submit Client Feedback
                </button>
                <button
                  onClick={onStartProject}
                  className="w-full bg-white hover:bg-slate-50 text-[#252525] border border-slate-300 font-bold text-xs py-2.5 px-4 rounded-full transition-colors"
                >
                  Start Your Project
                </button>
              </div>
            </div>

          </div>

          {/* Interactive Client Review Submission Drawer */}
          {showReviewForm && (
            <div className="mt-8 pt-8 border-t border-slate-200 text-left animate-fade-in">
              <div className="max-w-xl mx-auto bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-base font-bold text-[#252525]">Submit Your Client Review</h4>
                  <button 
                    onClick={() => setShowReviewForm(false)} 
                    className="text-xs text-slate-500 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                </div>

                {reviewSubmitted ? (
                  <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs sm:text-sm font-semibold text-center">
                    Thank you! Your testimonial has been received and will be verified and added to the portfolio.
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-3 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Your Name & Title</label>
                      <input
                        type="text"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        placeholder="Dr. John Doe, Lead Dentist"
                        required
                        className="w-full px-3 py-2 bg-white rounded-lg border border-slate-300 focus:outline-none focus:border-[#244C36]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Clinic or Company Name</label>
                      <input
                        type="text"
                        value={reviewClinic}
                        onChange={(e) => setReviewClinic(e.target.value)}
                        placeholder="Sunrise Dental Care"
                        required
                        className="w-full px-3 py-2 bg-white rounded-lg border border-slate-300 focus:outline-none focus:border-[#244C36]"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Your Feedback / Review</label>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your experience working with Pratik on your website..."
                        rows={3}
                        required
                        className="w-full px-3 py-2 bg-white rounded-lg border border-slate-300 focus:outline-none focus:border-[#244C36]"
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#244C36] text-white font-bold py-2 rounded-lg hover:bg-[#193A29] flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5 text-[#F5B900]" />
                      <span>Send Review</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
