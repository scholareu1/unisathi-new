import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Flame, 
  Award, 
  Building, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useUniSathi, NavigationTab } from '../context/UniSathiContext.tsx';

export interface StorySlide {
  title: string;
  text: string;
  highlight?: string;
  ctaText: string;
  actionTab: NavigationTab;
}

export interface StoryItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  iconBg: string;
  imageUrl: string;
  author: string;
  slides: StorySlide[];
}

export const STORIES_DATA: StoryItem[] = [
  {
    id: 'story-adm-2026',
    title: 'Admissions 2026',
    subtitle: 'SAARC Seats Open',
    tag: 'URGENT',
    iconBg: 'from-orange-500 to-amber-500',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&q=80',
    author: 'Kathmandu Central Helpdesk',
    slides: [
      {
        title: '2026 Direct SAARC Admission Quotas',
        highlight: 'No Indian Entrance Needed for Selected Quotas',
        text: 'Top NAAC A++ Indian universities have opened dedicated seats for Nepali students based directly on Class 12 (NEB) & Diploma percentages.',
        ctaText: 'Explore Verified Universities',
        actionTab: 'universities'
      },
      {
        title: 'Tribhuvan University (TU) Recognition',
        highlight: '100% Equivalence Guaranteed',
        text: 'Every institution listed on UniSathi holds UGC & AICTE approval, ensuring effortless degree equivalence at Curriculum Development Centre (CDC), TU Kirtipur.',
        ctaText: 'Compare Universities',
        actionTab: 'compare'
      }
    ]
  },
  {
    id: 'story-pkg-highest',
    title: '₹1.7 Cr Placement',
    subtitle: 'Global & Domestic',
    tag: 'RECORDS',
    iconBg: 'from-emerald-500 to-teal-600',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000&q=80',
    author: 'Delhi Placement Cell',
    slides: [
      {
        title: 'Top International Offers Break Records',
        highlight: 'Highest Package: ₹1.70 Crore (US Offer)',
        text: 'Chandigarh University, VIT Vellore, and Manipal reported record international packages of ₹1.7 Cr, ₹1.02 Cr, and ₹85 LPA for engineering and MCA graduates.',
        ctaText: 'Check High Placement Colleges',
        actionTab: 'universities'
      },
      {
        title: 'Domestic Highest Offers at ₹54+ LPA',
        highlight: 'Domestic CTC: ₹54.75 LPA',
        text: 'Companies like Amazon, Microsoft, Intel, and JP Morgan Chase recruited directly from on-campus recruitment drives open to international students.',
        ctaText: 'Compare Placement Stats',
        actionTab: 'compare'
      }
    ]
  },
  {
    id: 'story-50-schol',
    title: '50+ Scholarships',
    subtitle: 'COMPEX, ICCR & SAARC',
    tag: 'FREE GUIDE',
    iconBg: 'from-blue-600 to-indigo-600',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000&q=80',
    author: 'Scholarship Directorate',
    slides: [
      {
        title: '50+ Verified Scholarships Directory',
        highlight: '100% Tuition & Living Allowances',
        text: 'Access complete eligibility guidelines for Embassy of India COMPEX, ICCR Golden Jubilee, and institutional SAARC merit fee concessions.',
        ctaText: 'View Scholarships Directory',
        actionTab: 'scholarships'
      }
    ]
  },
  {
    id: 'story-diploma-masters',
    title: 'Diploma & Masters',
    subtitle: 'Polytechnic, MCA & MBA',
    tag: 'NEW STREAMS',
    iconBg: 'from-purple-600 to-pink-600',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1000&q=80',
    author: 'Academic Council',
    slides: [
      {
        title: 'After 10th / SEE & Lateral Entry',
        highlight: '3-Year Polytechnic & B.Tech 2nd Year',
        text: 'Students after SEE can enroll in 3-Year Engineering Diplomas. Diploma holders qualify for direct 2nd-year B.Tech lateral entry.',
        ctaText: 'Launch UniMatch for Diploma',
        actionTab: 'unimatch'
      },
      {
        title: 'Master Programs: MCA, MBA, M.Tech',
        highlight: '2-Year Industry-Ready Postgrad',
        text: 'High-demand Master of Computer Applications (MCA) and MBA dual specialization with global corporate internships.',
        ctaText: 'Explore Master Degrees',
        actionTab: 'universities'
      }
    ]
  },
  {
    id: 'story-border-nepal',
    title: 'Nepal Desks',
    subtitle: 'Hostels & Food',
    tag: 'SUPPORT',
    iconBg: 'from-rose-500 to-red-600',
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1000&q=80',
    author: 'Student Welfare',
    slides: [
      {
        title: 'Nepali Student Communities & Cafes',
        highlight: 'Dedicated International Student Wardens',
        text: 'Campuses host active Nepali Student Associations with Dashain/Tihar celebrations, border pickup from Raxaul/Sunauli, and Dal-Bhat mess options.',
        ctaText: 'Connect with Seniors',
        actionTab: 'connect'
      }
    ]
  }
];

export const GrowwStoriesBar: React.FC = () => {
  const { setActiveTab } = useUniSathi();
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto progression for stories like Instagram / Groww
  useEffect(() => {
    if (!activeStory || isPaused) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (activeSlideIndex < activeStory.slides.length - 1) {
            setActiveSlideIndex((i) => i + 1);
            return 0;
          } else {
            // Find next story
            const currentIdx = STORIES_DATA.findIndex((s) => s.id === activeStory.id);
            if (currentIdx < STORIES_DATA.length - 1) {
              setActiveStory(STORIES_DATA[currentIdx + 1]);
              setActiveSlideIndex(0);
              return 0;
            } else {
              setActiveStory(null);
              return 0;
            }
          }
        }
        return prev + 2.5; // ~4 seconds per slide
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeStory, activeSlideIndex, isPaused]);

  const handleOpenStory = (story: StoryItem) => {
    setActiveStory(story);
    setActiveSlideIndex(0);
    setProgress(0);
  };

  const handleCloseStory = () => {
    setActiveStory(null);
    setProgress(0);
  };

  const handleNextSlide = () => {
    if (!activeStory) return;
    if (activeSlideIndex < activeStory.slides.length - 1) {
      setActiveSlideIndex(activeSlideIndex + 1);
      setProgress(0);
    } else {
      const currentIdx = STORIES_DATA.findIndex((s) => s.id === activeStory.id);
      if (currentIdx < STORIES_DATA.length - 1) {
        setActiveStory(STORIES_DATA[currentIdx + 1]);
        setActiveSlideIndex(0);
        setProgress(0);
      } else {
        handleCloseStory();
      }
    }
  };

  const handlePrevSlide = () => {
    if (!activeStory) return;
    if (activeSlideIndex > 0) {
      setActiveSlideIndex(activeSlideIndex - 1);
      setProgress(0);
    } else {
      const currentIdx = STORIES_DATA.findIndex((s) => s.id === activeStory.id);
      if (currentIdx > 0) {
        setActiveStory(STORIES_DATA[currentIdx - 1]);
        setActiveSlideIndex(0);
        setProgress(0);
      }
    }
  };

  const currentSlide = activeStory ? activeStory.slides[activeSlideIndex] : null;

  return (
    <div className="w-full bg-white border-b border-slate-200/80 py-3 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Live Updates & Stories
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold hidden sm:inline">
              Groww-style Story System
            </span>
          </div>
          <span className="text-[11px] text-slate-400">Tap to watch updates</span>
        </div>

        {/* Horizontal Scroll Story Bubbles (Flipkart/Groww Style) */}
        <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto scrollbar-hide py-1 snap-x">
          {STORIES_DATA.map((story) => (
            <button
              key={story.id}
              type="button"
              onClick={() => handleOpenStory(story)}
              className="flex flex-col items-center gap-1.5 shrink-0 focus:outline-hidden group cursor-pointer snap-start"
            >
              {/* Gradient Ring Avatar */}
              <div className="relative p-0.5 rounded-full bg-gradient-to-tr from-[#F97316] via-pink-500 to-indigo-600 group-hover:scale-105 transition-transform">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white bg-slate-900 relative">
                  <img
                    src={story.imageUrl}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white font-bold text-center py-0.5 uppercase tracking-tighter truncate px-1">
                    {story.tag}
                  </span>
                </div>
              </div>

              <div className="text-center w-16 sm:w-20">
                <span className="text-[11px] sm:text-xs font-bold text-slate-800 block truncate group-hover:text-orange-600 transition-colors">
                  {story.title}
                </span>
                <span className="text-[9px] text-slate-400 block truncate leading-tight">
                  {story.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-screen Story Modal Overlay */}
      {activeStory && currentSlide && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-fadeIn"
          onMouseDown={() => setIsPaused(true)}
          onMouseUp={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="relative w-full max-w-md h-[90vh] sm:h-[800px] max-h-[850px] bg-slate-950 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between text-white border border-white/10 animate-scaleUp">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img
                src={activeStory.imageUrl}
                alt=""
                className="w-full h-full object-cover opacity-50 scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
            </div>

            {/* Top Navigation & Multi-segment Progress Bars */}
            <div className="relative z-10 p-4 space-y-3">
              {/* Segment Bars */}
              <div className="flex gap-1.5 w-full">
                {activeStory.slides.map((_, idx) => (
                  <div
                    key={idx}
                    className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-white transition-all duration-100 ease-linear rounded-full"
                      style={{
                        width:
                          idx < activeSlideIndex
                            ? '100%'
                            : idx === activeSlideIndex
                            ? `${progress}%`
                            : '0%'
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Author & Close */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center font-bold text-xs shadow-md">
                    🇳🇵
                  </div>
                  <div>
                    <h4 className="text-xs font-bold leading-tight text-white">
                      {activeStory.title}
                    </h4>
                    <span className="text-[10px] text-slate-300">
                      {activeStory.author}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseStory}
                  className="p-1.5 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Left/Right Tap Navigation Zones */}
            <div className="absolute inset-y-16 inset-x-0 z-10 flex">
              <div 
                className="w-1/2 h-full cursor-pointer"
                onClick={handlePrevSlide}
                title="Previous slide"
              />
              <div 
                className="w-1/2 h-full cursor-pointer"
                onClick={handleNextSlide}
                title="Next slide"
              />
            </div>

            {/* Bottom Content Card */}
            <div className="relative z-20 p-5 sm:p-6 space-y-4">
              {currentSlide.highlight && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-orange-500 text-white shadow-lg">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{currentSlide.highlight}</span>
                </div>
              )}

              <h2 className="text-xl sm:text-2xl font-black font-display leading-tight text-white drop-shadow-md">
                {currentSlide.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed drop-shadow-sm">
                {currentSlide.text}
              </p>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab(currentSlide.actionTab);
                    handleCloseStory();
                  }}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer active:scale-95"
                >
                  <span>{currentSlide.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
