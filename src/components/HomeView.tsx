import React from 'react';
import { 
  ArrowRight, 
  Users
} from 'lucide-react';
import { HeroSection } from './HeroSection.tsx';
import { FindYourPerfectUniversity } from './FindYourPerfectUniversity.tsx';
import { HowItWorksSection, PopularCoursesSection, TestimonialsSection } from './HomeSections.tsx';
import { GrowwStoriesBar } from './GrowwStoriesBar.tsx';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { Download, Award, ShieldCheck, Sparkles } from 'lucide-react';

interface HomeViewProps {
  onSearch: (q: string) => void;
  onSelectStream: (st: string) => void;
  onOpenCareerChat: () => void;
  onOpenCommunityModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  onSearch, 
  onSelectStream,
  onOpenCareerChat,
  onOpenCommunityModal
}) => {
  const { 
    mentors, 
    setActiveTab
  } = useUniSathi();

  return (
    <div className="space-y-10 sm:space-y-14 animate-fadeIn">
      {/* Groww / Flipkart-style Live Stories Updates Bar */}
      <GrowwStoriesBar />

      {/* 1. Hero Section (Clean Search & Popular Tags) */}
      <HeroSection onSearchSubmit={onSearch} />

      {/* 2. Exclusive Community Benefit: Verify Number & Download 50+ Scholarships Pack */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-[#0A192F] rounded-3xl p-5 sm:p-7 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-5 border border-emerald-500/30">
          <div className="space-y-1.5 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified 2026-2027 Admissions Guide</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              Join Our Community & Download the 50+ Indian Scholarships Guide
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Verify your mobile or WhatsApp number to unlock full details on Embassy COMPEX, ICCR Golden Jubilee, and institutional tuition waivers up to 100%.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCommunityModal}
            className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all shrink-0 cursor-pointer active:scale-95"
          >
            <Download className="w-4 h-4 text-slate-950" />
            <span>Verify & Download 50+ Guide</span>
          </button>
        </div>
      </section>

      {/* 3. Find Your Perfect University (5 Core Features: Explore Universities, Universities, Explore Scholarships, Compare Universities, Try with Match) */}
      <FindYourPerfectUniversity onOpenChat={onOpenCareerChat} />

      {/* 3. Popular Study Streams */}
      <PopularCoursesSection onSelectCourse={onSelectStream} />

      {/* 4. How It Works in 3 Clear Steps */}
      <HowItWorksSection />

      {/* 5. Connect With Nepali Seniors Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0A192F] to-[#1E3A8A] rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30">
              <Users className="w-3.5 h-3.5 text-orange-400" />
              <span>Connect With Students (CWS)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Have Questions About Hostels, Food, or TU Equivalence?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Don't rely on generic consultancy claims. Chat with verified seniors from Pokhara, Kathmandu, and Chitwan currently enrolled at Indian campuses.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('connect');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-500/25 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Talk to a Senior Mentor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-slate-300">
                100% Free & Contact Info Protected
              </span>
            </div>
          </div>

          {/* Quick Mentors Avatar Stack */}
          <div className="grid grid-cols-2 gap-3 shrink-0 w-full sm:w-auto">
            {mentors.slice(0, 2).map(m => (
              <div key={m.id} className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <img src={m.avatarUrl} alt="" className="w-9 h-9 rounded-xl object-cover ring-2 ring-white/30" />
                  <div>
                    <div className="font-bold text-xs text-white truncate max-w-[120px]">{m.name}</div>
                    <div className="text-[10px] text-orange-300">From {m.fromCityNepal.split(',')[0]}</div>
                  </div>
                </div>
                <div className="text-[11px] text-slate-300 truncate max-w-[150px]">{m.currentUniversity.split('(')[0]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Student Testimonials */}
      <TestimonialsSection />

      {/* 7. Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-amber-600 p-8 sm:p-12 text-white shadow-xl text-center space-y-4 relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              Ready to Discover Your Ideal University in India?
            </h2>
            <p className="text-xs sm:text-sm text-orange-100 leading-relaxed">
              Join thousands of Nepali students making informed, confident choices with verified fees and scholarship guidance.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onOpenCareerChat}
                className="px-6 py-3 rounded-full bg-black hover:bg-slate-900 text-white text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer"
              >
                Free Expert Career Advice &gt;
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('unimatch');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-white text-[#0A192F] hover:bg-slate-100 text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer"
              >
                Try UniMatch Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
