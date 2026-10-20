import React from 'react';
import { 
  MapPin, 
  Award, 
  GraduationCap, 
  Check, 
  Plus, 
  ArrowRight, 
  ExternalLink,
  Users,
  ShieldCheck,
  Building
} from 'lucide-react';
import { University } from '../types/index.ts';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { formatCurrency } from '../utils/matching.ts';

interface UniversityCardProps {
  university: University;
  onViewDetails: (uni: University) => void;
  onApplyNow: (uni: University) => void;
}

export const UniversityCard: React.FC<UniversityCardProps> = ({
  university,
  onViewDetails,
  onApplyNow
}) => {
  const { 
    currency, 
    compareList, 
    addToCompare, 
    removeFromCompare, 
    savedUniversities, 
    toggleSaveUniversity 
  } = useUniSathi();

  const isCompared = compareList.includes(university.id);
  const isSaved = savedUniversities.includes(university.id);

  // Calculate lowest annual fee
  const lowestFee = university.courses.reduce(
    (min, c) => Math.min(min, c.annualTuitionINR), 
    Infinity
  );

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(university.id);
    } else {
      const added = addToCompare(university.id);
      if (!added && compareList.length >= 3) {
        alert('You can compare up to 3 universities at a time.');
      }
    }
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSaveUniversity(university.id);
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
      {/* Banner & Floating Badges */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={university.bannerUrl}
          alt={university.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

        {/* Top Badges */}
        {/* Top Badges - Compact & Minimized */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1 items-center">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-white/95 text-[#0A192F] shadow-xs flex items-center gap-1 backdrop-blur-xs">
            <ShieldCheck className="w-3 h-3 text-blue-600" />
            <span>NAAC {university.naacGrade}</span>
          </span>

          {university.nirfRanking && (
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#0A192F]/90 text-white shadow-xs backdrop-blur-xs">
              NIRF #{university.nirfRanking}
            </span>
          )}
        </div>

        {/* Save / Bookmark Button */}
        <button
          type="button"
          onClick={handleSaveClick}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
            isSaved 
              ? 'bg-rose-500 text-white shadow-md' 
              : 'bg-black/40 text-white hover:bg-black/60'
          }`}
          title={isSaved ? 'Remove from saved' : 'Save university'}
          aria-label="Save university"
        >
          <svg 
            className="w-4 h-4 fill-current" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={isSaved ? 0 : 2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Location & Established Overlay */}
        <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium drop-shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span className="line-clamp-1">{university.city}, {university.state}</span>
          </div>
          <span className="text-[11px] text-slate-300 font-medium bg-black/40 px-2 py-0.5 rounded-md backdrop-blur-xs">
            Est. {university.established}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Header with Prominent Logo */}
          <div className="flex items-start gap-3">
            <div className="relative shrink-0">
              <img
                src={university.logoUrl}
                alt=""
                className="w-14 h-14 rounded-2xl object-cover border-2 border-slate-100 shadow-sm p-1 bg-white"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=160&q=80';
                }}
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full ring-2 ring-white">
                <Check className="w-2.5 h-2.5" />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider block">
                {university.type}
              </span>
              <h3 
                onClick={() => onViewDetails(university)}
                className="font-bold text-slate-900 text-base sm:text-lg leading-snug hover:text-blue-700 cursor-pointer transition-colors line-clamp-1"
                title={university.name}
              >
                {university.name}
              </h3>
              <span className="text-xs text-slate-500 block truncate">
                {university.shortName} • {university.city}
              </span>
            </div>
          </div>

          {/* Quick Nepali Student Support Highlights */}
          <div className="mt-3 py-1.5 px-2.5 rounded-xl bg-orange-50/70 border border-orange-100 flex items-center justify-between text-xs text-[#0A192F]">
            <div className="flex items-center gap-1.5 font-semibold">
              <span className="text-sm">🇳🇵</span>
              <span>{university.nepalSupport.nepaliStudentCount}+ Nepali Seniors</span>
            </div>
            {university.nepalSupport.equivalenceSupport && (
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100/70 px-2 py-0.5 rounded-md">
                TU Equivalence OK
              </span>
            )}
          </div>

          {/* Highest Package: Domestic Student & International Student */}
          <div className="mt-3 grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px]">
            <div>
              <span className="text-[10px] text-slate-500 uppercase tracking-tight block font-semibold">
                🇮🇳 Domestic Highest
              </span>
              <span className="font-extrabold text-[#0A192F] text-xs">
                ₹{university.placementStats.highestDomesticPackageLPA || university.placementStats.highestPackageLPA} LPA
              </span>
            </div>
            <div className="border-l border-slate-200 pl-2">
              <span className="text-[10px] text-emerald-700 uppercase tracking-tight block font-bold">
                🌍 International Offer
              </span>
              <span className="font-extrabold text-emerald-600 text-xs">
                {university.placementStats.highestInternationalPackageText || 
                 (university.placementStats.highestInternationalPackageLPA 
                   ? `₹${university.placementStats.highestInternationalPackageLPA >= 100 
                        ? (university.placementStats.highestInternationalPackageLPA / 100).toFixed(2) + ' Cr' 
                        : university.placementStats.highestInternationalPackageLPA + ' LPA'}`
                   : `₹1.02 Cr`)}
              </span>
            </div>
          </div>

          {/* Popular Courses Pills */}
          <div className="mt-3">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
              <span>Available Programs ({university.courses.length})</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {university.courses.slice(0, 3).map(c => (
                <span 
                  key={c.id} 
                  className="px-2 py-0.5 text-xs rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium"
                >
                  {c.degree}
                </span>
              ))}
              {university.courses.length > 3 && (
                <span className="px-1.5 py-0.5 text-xs rounded-md bg-slate-50 text-slate-500 font-medium">
                  +{university.courses.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Pricing & Compare Toggle */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[11px] text-slate-500 block leading-tight font-medium">
                Annual Tuition from
              </span>
              <div className="font-extrabold text-[#0A192F] text-lg font-display">
                {formatCurrency(lowestFee, currency)}
                <span className="text-xs font-normal text-slate-500 ml-1">/year</span>
              </div>
            </div>

            {/* Compare checkbox / button */}
            <button
              type="button"
              onClick={handleCompareClick}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                isCompared
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
              title={isCompared ? 'Remove from comparison' : 'Add to side-by-side comparison'}
            >
              {isCompared ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-blue-600" />}
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => onViewDetails(university)}
              className="w-full py-2 px-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors text-center"
            >
              View Profile
            </button>

            <button
              type="button"
              onClick={() => onApplyNow(university)}
              className="w-full py-2 px-3 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-xs shadow-orange-500/20 transition-all flex items-center justify-center gap-1 text-center"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
