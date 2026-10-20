import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Check, 
  MapPin, 
  ShieldCheck, 
  Award, 
  GraduationCap, 
  Home, 
  Briefcase, 
  Share2, 
  Printer, 
  ArrowRight,
  Trash2,
  Building
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { formatCurrency } from '../utils/matching.ts';
import { University } from '../types/index.ts';

export const UniversityCompareView: React.FC = () => {
  const { 
    universities, 
    compareList, 
    removeFromCompare, 
    clearCompare, 
    addToCompare,
    currency, 
    startAdmissionInquiry,
    setSelectedUniForModal,
    currentUser,
    submitInquiry
  } = useUniSathi();

  const [copiedShare, setCopiedShare] = useState(false);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [quickApplyUni, setQuickApplyUni] = useState<University | null>(null);
  const [applyCourseId, setApplyCourseId] = useState('');
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applySuccessMessage, setApplySuccessMessage] = useState(false);

  // Get compared university objects
  const comparedUnis = universities.filter(u => compareList.includes(u.id));

  // Available universities to add
  const availableToAdd = universities.filter(u => !compareList.includes(u.id));

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header with Title & Action Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 mb-2">
            <span>Side-by-Side Evaluation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display">
            Compare Indian Universities
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Analyze tuition fees, hostel expenses, placement stats, and Nepali student support across up to 3 selected institutions.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {compareList.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleShare}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <Share2 className="w-3.5 h-3.5 text-blue-600" />
                <span>{copiedShare ? 'Copied Link!' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="hidden sm:flex px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold items-center gap-1.5 transition-colors shadow-xs"
              >
                <Printer className="w-3.5 h-3.5 text-slate-600" />
                <span>Print / PDF</span>
              </button>

              <button
                type="button"
                onClick={clearCompare}
                className="px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            </>
          )}

          {compareList.length < 3 && availableToAdd.length > 0 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setSelectorOpen(!selectorOpen)}
                className="px-3.5 py-2 rounded-xl bg-[#0A192F] hover:bg-[#1E3A8A] text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs"
              >
                <Plus className="w-4 h-4 text-orange-400" />
                <span>Add University ({compareList.length}/3)</span>
              </button>

              {selectorOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-30 max-h-64 overflow-y-auto">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Select University to Compare
                  </div>
                  {availableToAdd.map(uni => (
                    <button
                      key={uni.id}
                      type="button"
                      onClick={() => {
                        addToCompare(uni.id);
                        setSelectorOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center gap-2.5 transition-colors"
                    >
                      <img src={uni.logoUrl} alt="" className="w-6 h-6 rounded-md object-cover" />
                      <div className="truncate">
                        <div className="text-xs font-bold text-slate-800 truncate">{uni.name}</div>
                        <div className="text-[10px] text-slate-500">{uni.city}, {uni.state}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* When Empty */}
      {comparedUnis.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300 p-8">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mx-auto mb-4">
            <Building className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            No universities selected for comparison yet
          </h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto mt-1 mb-6">
            Browse our verified university directory and click "Compare" on 2 or 3 institutions to evaluate fees, campus life, and scholarships side-by-side.
          </p>
          <div className="flex justify-center gap-3">
            {universities.slice(0, 3).map(u => (
              <button
                key={u.id}
                type="button"
                onClick={() => addToCompare(u.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
              >
                + Add {u.shortName}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Comparison Table Container */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70">
                  <th className="p-4 sm:p-5 w-52 min-w-[200px] text-xs font-bold text-slate-500 uppercase tracking-wider">
                    University Overview
                  </th>
                  {comparedUnis.map(uni => (
                    <th key={uni.id} className="p-4 sm:p-5 min-w-[260px] max-w-[320px] align-top relative">
                      <button
                        type="button"
                        onClick={() => removeFromCompare(uni.id)}
                        className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Remove from comparison"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="flex items-start gap-3">
                        <img
                          src={uni.logoUrl}
                          alt=""
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 p-0.5 bg-white shrink-0"
                        />
                        <div className="pr-6">
                          <span className="text-[10px] font-bold text-blue-700 uppercase">
                            {uni.type}
                          </span>
                          <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                            {uni.name}
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                            <MapPin className="w-3 h-3 text-orange-500" />
                            <span>{uni.city}, {uni.state}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedUniForModal(uni)}
                          className="flex-1 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg text-center"
                        >
                          View Profile
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuickApplyUni(uni);
                            setApplyCourseId(uni.courses[0]?.id || '');
                            setApplicantName(currentUser?.name || 'Nepali Applicant');
                            setApplicantEmail(currentUser?.email || 'applicant@unisathi.student');
                            setApplicantPhone(currentUser?.phone || '+977 9800000000');
                            setApplySuccessMessage(false);
                          }}
                          className="flex-1 py-1.5 text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] rounded-lg text-center shadow-xs cursor-pointer active:scale-95 transition-all"
                        >
                          Apply Now
                        </button>
                      </div>
                    </th>
                  ))}
                  {/* Fill placeholder columns if less than 3 */}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <th key={idx} className="p-4 sm:p-5 min-w-[240px] text-center border-l border-dashed border-slate-200 bg-slate-50/30">
                      <div className="py-8 space-y-2">
                        <span className="text-xs text-slate-400 font-medium block">
                          Slot Available
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectorOpen(true)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-blue-600 hover:bg-blue-50"
                        >
                          + Add University
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 text-sm">
                {/* Row: NAAC & NIRF */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>Accreditation & Rank</span>
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800">
                          NAAC {uni.naacGrade}
                        </span>
                        {uni.nirfRanking ? (
                          <span className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-900">
                            NIRF #{uni.nirfRanking}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">NIRF Unranked</span>
                        )}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Annual Tuition Fees */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-orange-500" />
                      <span>Annual Tuition Fee ({currency})</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-normal">Starting to Highest</span>
                  </td>
                  {comparedUnis.map(uni => {
                    const lowest = Math.min(...uni.courses.map(c => c.annualTuitionINR));
                    const highest = Math.max(...uni.courses.map(c => c.annualTuitionINR));
                    return (
                      <td key={uni.id} className="p-4 sm:p-5">
                        <div className="font-extrabold text-[#0A192F] text-base font-display">
                          {formatCurrency(lowest, currency)}
                        </div>
                        <div className="text-xs text-slate-500">
                          up to {formatCurrency(highest, currency)}/year
                        </div>
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Hostel & Mess */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <Home className="w-4 h-4 text-indigo-600" />
                      <span>Hostel & Mess ({currency})</span>
                    </div>
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5 space-y-1">
                      <div className="text-xs text-slate-700">
                        <strong>Non-AC:</strong> {formatCurrency(uni.hostelFeesAnnualINR.nonAc, currency)}
                      </div>
                      <div className="text-xs text-slate-700">
                        <strong>AC:</strong> {formatCurrency(uni.hostelFeesAnnualINR.ac, currency)}
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                        {uni.messDetails}
                      </p>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Available Degrees */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    Key Available Degrees
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5">
                      <div className="flex flex-wrap gap-1">
                        {uni.courses.map(c => (
                          <span
                            key={c.id}
                            className="px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-800 font-medium border border-slate-200"
                          >
                            {c.degree}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Nepali Student Community */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    Nepali Student Support
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5 space-y-1">
                      <div className="text-xs font-bold text-orange-600 flex items-center gap-1.5">
                        <span>🇳🇵</span>
                        <span>{uni.nepalSupport.nepaliStudentCount}+ Nepali Students</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        {uni.nepalSupport.nepaliAssociation}
                      </div>
                      <div className="text-[11px] text-emerald-700 font-semibold">
                        {uni.nepalSupport.equivalenceSupport ? '✓ Tribhuvan University (TU) Equivalence Guidance' : '—'}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Placements */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-emerald-600" />
                      <span>Placement Records</span>
                    </div>
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5 space-y-1.5">
                      <div className="text-xs text-slate-700">
                        <strong>Average Package:</strong> ₹{uni.placementStats.averagePackageLPA} LPA
                      </div>
                      <div className="text-xs text-blue-800 font-bold bg-blue-50/80 px-2 py-0.5 rounded border border-blue-100">
                        🇮🇳 Domestic: ₹{uni.placementStats.highestDomesticPackageLPA || uni.placementStats.highestPackageLPA} LPA
                      </div>
                      <div className="text-xs text-emerald-800 font-bold bg-emerald-50/80 px-2 py-0.5 rounded border border-emerald-100">
                        🌍 International: {uni.placementStats.highestInternationalPackageText ||
                          (uni.placementStats.highestInternationalPackageLPA
                            ? `₹${uni.placementStats.highestInternationalPackageLPA >= 100
                                 ? (uni.placementStats.highestInternationalPackageLPA / 100).toFixed(2) + ' Cr'
                                 : uni.placementStats.highestInternationalPackageLPA + ' LPA'}`
                            : `₹1.02 Cr`)}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1 pt-0.5">
                        Top: {uni.placementStats.topRecruiters.slice(0, 3).join(', ')}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Scholarships */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    Scholarships Available
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5">
                      <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                        {uni.scholarshipsAvailable.map((s, i) => (
                          <li key={i} className="line-clamp-2">{s}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>

                {/* Row: Admission Deadline */}
                <tr>
                  <td className="p-4 sm:p-5 font-semibold text-slate-800 bg-slate-50/50">
                    Admission Deadline
                  </td>
                  {comparedUnis.map(uni => (
                    <td key={uni.id} className="p-4 sm:p-5">
                      <div className="text-xs font-bold text-slate-900">
                        {uni.admissionDeadlines.deadlineDate}
                      </div>
                      <span className="inline-block mt-0.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {uni.admissionDeadlines.isOngoing ? 'Applications Open' : 'Closed'}
                      </span>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedUnis.length }).map((_, idx) => (
                    <td key={idx} className="p-4 sm:p-5 border-l border-dashed border-slate-200" />
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Quick Apply Modal from Comparison */}
      {quickApplyUni && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
          <div 
            className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-[#0A192F] p-5 sm:p-6 text-white relative">
              <button
                type="button"
                onClick={() => setQuickApplyUni(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <img
                  src={quickApplyUni.logoUrl}
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover bg-white p-1 border border-white/20 shadow-sm"
                />
                <div>
                  <div className="text-[10px] uppercase font-bold text-orange-400">
                    Direct Comparison Application
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    {quickApplyUni.name}
                  </h3>
                  <div className="text-xs text-slate-300">
                    {quickApplyUni.city}, {quickApplyUni.state} • NAAC {quickApplyUni.naacGrade}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-4">
              {applySuccessMessage ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-lg">
                    Admission Inquiry Submitted!
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                    Your application for <strong>{quickApplyUni.name}</strong> has been logged and assigned to Senior Counselor Ankit. You will receive an offer assessment via WhatsApp shortly.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => setQuickApplyUni(null)}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
                    >
                      Close Comparison Modal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setQuickApplyUni(null);
                        startAdmissionInquiry(quickApplyUni);
                      }}
                      className="px-4 py-2 rounded-xl bg-[#0A192F] hover:bg-[#1E3A8A] text-white text-xs font-bold"
                    >
                      Track in Admission Portal →
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const courseObj = quickApplyUni.courses.find(c => c.id === applyCourseId) || quickApplyUni.courses[0];
                    const defaultEmail = (applicantEmail && applicantEmail.includes('@')) 
                      ? applicantEmail.trim() 
                      : (currentUser?.email || 'student@unisathi.student');

                    submitInquiry({
                      userId: currentUser?.id || 'usr-nepali-student',
                      studentName: applicantName.trim() || 'Nepali Student',
                      studentEmail: defaultEmail,
                      studentPhone: applicantPhone.trim() || '+977 9800000000',
                      permanentAddressNepal: currentUser?.cityInNepal ? `Ward 4, ${currentUser.cityInNepal}, Nepal` : 'Kathmandu, Nepal',
                      selectedUniversityId: quickApplyUni.id,
                      selectedUniversityName: quickApplyUni.name,
                      selectedCourseId: courseObj ? courseObj.id : 'gen-deg',
                      selectedCourseName: courseObj ? courseObj.name : 'Bachelor Program',
                      currentQualification: currentUser?.currentEducation || 'NEB +2 Science',
                      marksPercentage: 76.5,
                      status: 'Inquiry Submitted',
                      counselorNotes: 'Submitted via University Side-by-Side Comparison Engine. Reviewed for SAARC merit.',
                      documents: [],
                      consentGiven: true
                    });

                    setApplySuccessMessage(true);
                  }}
                  className="space-y-4"
                >
                  {/* Select Target Program */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Target Course / Stream
                    </label>
                    <select
                      value={applyCourseId}
                      onChange={(e) => setApplyCourseId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:border-blue-600 focus:outline-hidden"
                    >
                      {quickApplyUni.courses.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.degree}) - ₹{c.annualTuitionINR.toLocaleString()}/yr
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Applicant Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Applicant Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="e.g. Suman Thapa"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="applicant@gmail.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        placeholder="+977 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
                    >
                      <span>Submit Direct Application</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
