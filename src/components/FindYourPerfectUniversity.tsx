import React, { useState } from 'react';
import { 
  Building2, 
  GraduationCap, 
  Gift, 
  Scale, 
  Sparkles,
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Target, 
  BookOpen, 
  BarChart3, 
  Users, 
  Star, 
  Wrench, 
  Headphones, 
  ShieldCheck,
  Compass
} from 'lucide-react';
import { useUniSathi, NavigationTab } from '../context/UniSathiContext.tsx';

interface FindYourPerfectUniversityProps {
  onOpenChat: () => void;
}

export const FindYourPerfectUniversity: React.FC<FindYourPerfectUniversityProps> = ({ onOpenChat }) => {
  const { setActiveTab } = useUniSathi();
  const [activeHighlight, setActiveHighlight] = useState<number>(0);

  // The 5 core features requested by the user:
  // 1. Explore Universities
  // 2. Universities
  // 3. Explore Scholarships
  // 4. Compare Universities
  // 5. Try with Match
  const actionCards: {
    id: NavigationTab;
    title: string;
    description: string;
    icon: React.ReactNode;
    iconBg: string;
    iconColor: string;
    borderColor: string;
    badge?: string;
  }[] = [
    {
      id: 'universities',
      title: 'Explore Universities',
      description: 'Search & filter by courses, streams & fee budgets',
      icon: <Compass className="w-6 h-6" />,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'hover:border-blue-400 group-hover:shadow-blue-500/10'
    },
    {
      id: 'universities',
      title: 'Universities',
      description: 'Accredited NAAC A++ & NIRF ranked Indian campuses',
      icon: <Building2 className="w-6 h-6" />,
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
      borderColor: 'hover:border-indigo-400 group-hover:shadow-indigo-500/10'
    },
    {
      id: 'scholarships',
      title: 'Explore Scholarships',
      description: 'COMPEX, ICCR & SAARC tuition waivers up to 100%',
      icon: <Gift className="w-6 h-6" />,
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-500',
      borderColor: 'hover:border-rose-400 group-hover:shadow-rose-500/10'
    },
    {
      id: 'compare',
      title: 'Compare Universities',
      description: 'Side-by-side fee matrices, rankings & hostels',
      icon: <Scale className="w-6 h-6" />,
      iconBg: 'bg-slate-100',
      iconColor: 'text-slate-700',
      borderColor: 'hover:border-slate-400 group-hover:shadow-slate-500/10'
    },
    {
      id: 'unimatch',
      title: 'Try with Match',
      description: 'AI & NEB grade eligibility match in 60 seconds',
      icon: <Sparkles className="w-6 h-6" />,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-200 hover:border-orange-500 group-hover:shadow-orange-500/15',
      badge: 'Smart Match'
    }
  ];

  // Carousel cycle handler
  const handlePrev = () => {
    setActiveHighlight((prev) => (prev === 0 ? actionCards.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveHighlight((prev) => (prev === actionCards.length - 1 ? 0 : prev + 1));
  };

  // 8 Why UniSathi benefits matching the user screenshot layout
  const whyCards = [
    {
      title: 'Tailored for Nepali Students',
      icon: <Target className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Comprehensive University Database',
      icon: <BookOpen className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Smart Comparison Tool',
      icon: <BarChart3 className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Connect with Nepali Students',
      icon: <Users className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Scholarship Hub',
      icon: <Star className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Step-by-Step Guidance',
      icon: <Wrench className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Dedicated Support Team',
      icon: <Headphones className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Verified Information',
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />
    }
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title with Carousel Arrows matching user's design */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            className="w-10 h-10 rounded-full bg-slate-400 hover:bg-slate-600 text-white flex items-center justify-center transition-all shadow-xs active:scale-95 cursor-pointer"
            aria-label="Previous feature"
            onClick={handlePrev}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2563EB] tracking-tight font-display text-center">
            Find Your Perfect University
          </h2>

          <button
            type="button"
            className="w-10 h-10 rounded-full bg-slate-400 hover:bg-slate-600 text-white flex items-center justify-center transition-all shadow-xs active:scale-95 cursor-pointer"
            aria-label="Next feature"
            onClick={handleNext}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* 5 Distinct Features: Explore University, Universities, Explore Scholarship, Compare University, Try with Match */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {actionCards.map((card, index) => {
            const isHighlighted = activeHighlight === index;
            const isSpanMobile = index === 4;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => {
                  setActiveTab(card.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-4 sm:p-5 rounded-2xl bg-white border text-left flex flex-col justify-between h-40 sm:h-48 group relative transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 cursor-pointer ${card.borderColor} ${
                  isSpanMobile ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isHighlighted ? 'ring-2 ring-blue-500/50 shadow-md' : 'border-slate-200'
                }`}
              >
                {/* Top Row: Icon + Arrow or Badge */}
                <div className="flex items-start justify-between w-full">
                  <div className={`w-12 h-12 rounded-2xl ${card.iconBg} ${card.iconColor} flex items-center justify-center shadow-xs transition-transform group-hover:scale-105`}>
                    {card.icon}
                  </div>
                  
                  <div className="flex items-center gap-1.5">
                    {card.badge && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-orange-500 text-white shadow-xs">
                        {card.badge}
                      </span>
                    )}
                    <div className="w-7 h-7 rounded-full bg-slate-50 group-hover:bg-blue-50 flex items-center justify-center transition-colors">
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Title & Subtitle */}
                <div className="space-y-1">
                  <div className="font-bold text-slate-900 text-base leading-snug group-hover:text-blue-600 transition-colors">
                    {card.title}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Free Expert Career Advice Pill Button matching User Screenshot */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex items-center gap-2 px-9 py-3.5 rounded-full bg-black hover:bg-slate-900 text-white font-bold text-sm sm:text-base shadow-xl shadow-black/15 hover:shadow-2xl hover:scale-105 transition-all cursor-pointer group active:scale-95"
          >
            <span>Free Expert Career Advice &gt;</span>
          </button>
        </div>

        {/* Why ScholarEU? / Why UniSathi? Section matching Screenshot */}
        <div className="pt-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] text-center font-display">
            Why UniSathi?
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyCards.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-blue-300 shadow-xs hover:shadow-md transition-all flex flex-col items-center justify-center text-center space-y-3 min-h-[120px]"
              >
                <div className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center shadow-xs">
                  {item.icon}
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 leading-tight">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
