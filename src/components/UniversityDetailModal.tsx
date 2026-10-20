import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  Globe, 
  ShieldCheck, 
  Award, 
  Calendar, 
  Home, 
  Utensils, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Info,
  Layers,
  GraduationCap
} from 'lucide-react';
import { University, UniversityCourse } from '../types/index.ts';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { formatCurrency } from '../utils/matching.ts';

interface UniversityDetailModalProps {
  university: University | null;
  onClose: () => void;
  onApplyCourse?: (uni: University, course?: UniversityCourse) => void;
}

export const UniversityDetailModal: React.FC<UniversityDetailModalProps> = ({
  university,
  onClose,
  onApplyCourse
}) => {
  const { 
    currency, 
    compareList, 
    addToCompare, 
    removeFromCompare,
    startAdmissionInquiry 
  } = useUniSathi();

  const [activeTab, setActiveTab] = useState<'courses' | 'hostel' | 'placements' | 'nepal' | 'facilities'>('courses');

  if (!university) return null;

  const isCompared = compareList.includes(university.id);

  const handleApplyClick = (course?: UniversityCourse) => {
    if (onApplyCourse) {
      onApplyCourse(university, course);
    } else {
      startAdmissionInquiry(university, course);
    }
  };

  const toggleCompare = () => {
    if (isCompared) {
      removeFromCompare(university.id);
    } else {
      addToCompare(university.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Campus Banner */}
        <div className="relative h-48 sm:h-56 bg-slate-900 shrink-0">
          <img
            src={university.bannerUrl}
            alt={university.name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Info Overlay */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div className="flex items-center gap-3">
              <img
                src={university.logoUrl}
                alt=""
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover bg-white p-1 border border-white/20 shadow-lg shrink-0"
              />
              <div className="text-white">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-500/90 text-white">
                    {university.type}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/90 text-white">
                    NAAC {university.naacGrade}
                  </span>
                  {university.nirfRanking && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-orange-500/90 text-white">
                      NIRF #{university.nirfRanking}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display leading-tight">
                  {university.name}
                </h2>
                <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-400" />
                    {university.city}, {university.state}
                  </span>
                  <span>•</span>
                  <span>Est. {university.established}</span>
                  <span>•</span>
                  <span>{university.campusSize} Campus</span>
                </div>
              </div>
            </div>

            <a
              href={university.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-semibold backdrop-blur-md transition-colors"
            >
              <span>Visit Website</span>
              <Globe className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Verification Status Banner */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-2 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified University Profile
            </span>
            <span>Source: {university.dataSource}</span>
          </div>
          <span className="text-slate-400">
            Last audited: {university.verifiedDate}
          </span>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="border-b border-slate-200 bg-white px-5 flex gap-1 overflow-x-auto">
          {[
            { id: 'courses', label: 'Courses & Fees', icon: <GraduationCap className="w-4 h-4" /> },
            { id: 'hostel', label: 'Hostel & Food', icon: <Home className="w-4 h-4" /> },
            { id: 'placements', label: 'Placements & Careers', icon: <Briefcase className="w-4 h-4" /> },
            { id: 'nepal', label: 'Nepali Student Cell', icon: <span className="text-sm">🇳🇵</span> },
            { id: 'facilities', label: 'Facilities', icon: <Sparkles className="w-4 h-4" /> }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3 px-3 text-xs sm:text-sm font-semibold border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-orange-500 text-[#0A192F] font-bold'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* Tab 1: Courses & Fees */}
          {activeTab === 'courses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Undergraduate & Postgraduate Programs
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tuition fees are displayed in {currency} per academic year. Scholarships apply against this tuition.
                  </p>
                </div>
                <div className="text-xs bg-blue-50 text-blue-800 px-2.5 py-1 rounded-lg border border-blue-200 font-semibold">
                  Showing in {currency}
                </div>
              </div>

              <div className="space-y-3">
                {university.courses.map(course => (
                  <div 
                    key={course.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[#0A192F] text-white">
                          {course.degree}
                        </span>
                        <span className="text-xs text-slate-500">
                          {course.duration}
                        </span>
                        <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                          {course.stream}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base">
                        {course.name}
                      </h4>
                      <p className="text-xs text-slate-600">
                        <strong className="text-slate-800">Eligibility:</strong> {course.eligibility} (Min {course.minPercentageNEB}% in NEB)
                      </p>
                      {course.scholarshipUpTo && (
                        <p className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Scholarship: {course.scholarshipUpTo}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center md:flex-col items-end justify-between md:justify-center border-t md:border-t-0 pt-3 md:pt-0 border-slate-200">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 block">Annual Tuition</span>
                        <div className="font-extrabold text-[#0A192F] text-lg font-display">
                          {formatCurrency(course.annualTuitionINR, currency)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplyClick(course)}
                        className="mt-2 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] transition-colors"
                      >
                        Apply for this Course
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Hostel & Food */}
          {activeTab === 'hostel' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-2 text-[#0A192F] font-bold text-sm mb-1">
                    <Home className="w-4 h-4 text-orange-500" />
                    <span>Non-AC Room (Annual)</span>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 font-display">
                    {formatCurrency(university.hostelFeesAnnualINR.nonAc, currency)}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Standard 2-3 sharing room with attached bathroom, study table, and storage wardrobe.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-2 text-[#0A192F] font-bold text-sm mb-1">
                    <Home className="w-4 h-4 text-blue-600" />
                    <span>AC Room (Annual)</span>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 font-display">
                    {formatCurrency(university.hostelFeesAnnualINR.ac, currency)}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Air-conditioned room with 24/7 power backup and hot water facilities.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-orange-200 bg-orange-50/50 space-y-2">
                <div className="flex items-center gap-2 text-[#0A192F] font-bold text-sm">
                  <Utensils className="w-4 h-4 text-orange-600" />
                  <span>Mess & Dietary Arrangements for Nepali Students</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {university.messDetails}
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-white font-medium border border-orange-200 text-slate-800">
                    🍚 Rice & Roti available in every meal
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white font-medium border border-orange-200 text-slate-800">
                    🥗 Pure Veg & Non-Veg separate kitchens
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white font-medium border border-orange-200 text-slate-800">
                    🥟 Nepali cafes nearby campus
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Placements */}
          {activeTab === 'placements' && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[11px] text-slate-500 block font-medium">Average Package</span>
                  <div className="text-xl font-extrabold text-[#0A192F] font-display mt-0.5">
                    ₹{university.placementStats.averagePackageLPA} LPA
                  </div>
                  <span className="text-[10px] text-slate-400">Approx {Math.round(university.placementStats.averagePackageLPA * 1.6 * 10) / 10}L NPR</span>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-center">
                  <span className="text-[11px] text-blue-900 block font-bold">🇮🇳 Domestic Highest</span>
                  <div className="text-xl font-extrabold text-blue-800 font-display mt-0.5">
                    ₹{university.placementStats.highestDomesticPackageLPA || university.placementStats.highestPackageLPA} LPA
                  </div>
                  <span className="text-[10px] text-blue-700">Top Indian Recruiter</span>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-center">
                  <span className="text-[11px] text-emerald-900 block font-bold">🌍 International Offer</span>
                  <div className="text-xl font-extrabold text-emerald-700 font-display mt-0.5">
                    {university.placementStats.highestInternationalPackageText ||
                     (university.placementStats.highestInternationalPackageLPA
                       ? `₹${university.placementStats.highestInternationalPackageLPA >= 100
                            ? (university.placementStats.highestInternationalPackageLPA / 100).toFixed(2) + ' Cr'
                            : university.placementStats.highestInternationalPackageLPA + ' LPA'}`
                       : `₹1.02 Cr`)}
                  </div>
                  <span className="text-[10px] text-emerald-600 font-semibold">USA / Global Offer</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                  <span className="text-[11px] text-slate-500 block font-medium">Placement Rate</span>
                  <div className="text-xl font-extrabold text-slate-900 font-display mt-0.5">
                    {university.placementStats.placementRatePercent}%
                  </div>
                  <span className="text-[10px] text-slate-400">Eligible Graduates</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Key Recruiting Partners
                </h4>
                <div className="flex flex-wrap gap-2">
                  {university.placementStats.topRecruiters.map((recruiter, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-xs font-semibold shadow-xs"
                    >
                      {recruiter}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Placement Rights for Nepali Citizens:</strong> Under the 1950 Treaty, Nepali citizens have equal employment rights in private Indian multinationals and corporate offices without work permit restrictions.
                </span>
              </div>
            </div>
          )}

          {/* Tab 4: Nepali Student Cell */}
          {activeTab === 'nepal' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🇳🇵</span>
                  <div>
                    <h4 className="font-bold text-[#0A192F] text-base">
                      {university.nepalSupport.nepaliAssociation}
                    </h4>
                    <span className="text-xs text-slate-600">
                      Over {university.nepalSupport.nepaliStudentCount} Nepali students currently enrolled across batches
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>TU Equivalence Assistance</span>
                  </div>
                  <p className="text-slate-600">
                    The university’s international student office assists with AIU equivalence and provides syllabus breakdown needed for Tribhuvan University (TU CDC) equivalence.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Border Transit & Welcome</span>
                  </div>
                  <p className="text-slate-600">
                    {university.nepalSupport.borderPickupAvailable 
                      ? 'Special seasonal shuttle pickup available from nearest border stations during initial reporting.' 
                      : 'International desk provides detailed transit guides from Kathmandu/Bhadrapur/Biratnagar.'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                <h4 className="font-bold text-slate-900 text-sm">
                  Dashain & Tihar Campus Environment
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The active Nepali student committee organizes on-campus Tika ceremonies, Deusi-Bhailo, and festive gatherings for students who remain on campus during mid-semester breaks.
                </p>
              </div>
            </div>
          )}

          {/* Tab 5: Facilities */}
          {activeTab === 'facilities' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-sm">
                Campus Infrastructure & Academic Facilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {university.facilities.map((fac, idx) => (
                  <div 
                    key={idx}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{fac}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Sticky Footer Action Bar */}
        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleCompare}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                isCompared
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{isCompared ? 'Remove from Comparison' : 'Add to Compare'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
            >
              Close
            </button>

            <button
              type="button"
              onClick={() => handleApplyClick()}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-md shadow-orange-500/20 transition-all flex items-center gap-2"
            >
              <span>Start Admission Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
