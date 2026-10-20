import React, { useState } from 'react';
import { 
  Search, 
  ArrowRight
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';

interface HeroSectionProps {
  onSearchSubmit: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearchSubmit }) => {
  const { setActiveTab } = useUniSathi();
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearchSubmit(searchInput.trim());
      setActiveTab('universities');
    }
  };

  return (
    <section className="relative overflow-hidden pt-4 pb-8 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-20 bg-gradient-to-b from-blue-50/70 via-white to-slate-50">
      {/* Background Decorative Rings */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-40 right-10 w-96 h-96 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="absolute top-40 -left-20 w-[30rem] h-[30rem] rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Main Hero Header - Clean & Compact on Mobile */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-4">
          {/* Tagline / Audience Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-white border border-slate-200/90 shadow-xs text-slate-800">
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
            <span className="text-[#0A192F] font-bold">One Dream • One Journey • One Sathi</span>
            <span className="text-slate-300">|</span>
            <span className="text-orange-600">Built for Nepali Students</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A192F] tracking-tight leading-tight font-display">
            Your Journey to the Right University Starts Here.
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-normal sm:leading-relaxed">
            Discover accredited Indian universities, compare fees in NPR & INR, unlock Embassy scholarships, and get guidance from verified Nepali seniors.
          </p>
        </div>

        {/* Live Search Box */}
        <div className="max-w-3xl mx-auto">
          <form 
            onSubmit={handleSearch}
            className="p-1.5 sm:p-2 rounded-2xl bg-white border border-slate-200/90 shadow-lg shadow-blue-950/5 flex flex-col sm:flex-row items-center gap-2"
          >
            <div className="flex-1 flex items-center gap-2 sm:gap-3 px-3 w-full">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search university name, degree (Diploma, B.Tech, MBA), or city..."
                className="w-full py-2 sm:py-2.5 text-xs sm:text-sm md:text-base text-slate-900 placeholder:text-slate-400 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2.5 sm:py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
            >
              <span>Explore Options</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick search tags */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2.5 text-[11px] sm:text-xs text-slate-500">
            <span className="font-semibold text-slate-400 hidden xs:inline">Popular:</span>
            {['B.Tech CSE', 'Diploma', 'VIT Vellore', 'MAHE Manipal', 'BSc Nursing', 'MBA', 'COMPEX'].map(tag => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setSearchInput(tag);
                  onSearchSubmit(tag);
                  setActiveTab('universities');
                }}
                className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Trust Badges & Stats - Minimal and Sleek on Mobile */}
        <div className="border-t border-slate-200/80 pt-4 sm:pt-6 max-w-4xl mx-auto grid grid-cols-4 gap-2 sm:gap-4 text-center">
          <div className="p-1">
            <div className="text-base sm:text-2xl font-extrabold text-[#0A192F] font-display">2,500+</div>
            <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5 font-medium leading-tight">Students Guided</div>
          </div>
          <div className="p-1">
            <div className="text-base sm:text-2xl font-extrabold text-[#0A192F] font-display">80+</div>
            <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5 font-medium leading-tight">Campuses</div>
          </div>
          <div className="p-1">
            <div className="text-base sm:text-2xl font-extrabold text-[#F97316] font-display">100% Free</div>
            <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5 font-medium leading-tight">Zero Agency Fee</div>
          </div>
          <div className="p-1">
            <div className="text-base sm:text-2xl font-extrabold text-[#0A192F] font-display">TU / AIU</div>
            <div className="text-[10px] sm:text-xs text-slate-500 mt-0.5 font-medium leading-tight">Equivalence</div>
          </div>
        </div>
      </div>
    </section>
  );
};
