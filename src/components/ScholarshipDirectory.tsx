import React, { useState } from 'react';
import { 
  Award, 
  Search, 
  Calendar, 
  ExternalLink, 
  Bookmark, 
  CheckCircle2, 
  FileText, 
  Filter, 
  ShieldCheck, 
  Sparkles,
  Info,
  Clock,
  ChevronRight,
  X
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { Scholarship, ScholarshipType } from '../types/index.ts';
import { CommunityScholarshipDownloadModal } from './CommunityScholarshipDownloadModal.tsx';

export const ScholarshipDirectory: React.FC = () => {
  const { 
    scholarships, 
    savedScholarships, 
    toggleSaveScholarship,
    selectedScholarshipForModal,
    setSelectedScholarshipForModal,
    startAdmissionInquiry
  } = useUniSathi();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [modalScholarship, setModalScholarship] = useState<Scholarship | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  // Filter scholarships
  const filteredScholarships = scholarships.filter(sch => {
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      const matchTitle = sch.title.toLowerCase().includes(q);
      const matchProvider = sch.provider.toLowerCase().includes(q);
      const matchDesc = sch.description.toLowerCase().includes(q);
      const matchCourse = sch.eligibleCourses.some(c => c.toLowerCase().includes(q));
      if (!matchTitle && !matchProvider && !matchDesc && !matchCourse) return false;
    }

    if (selectedType !== 'All' && sch.type !== selectedType) {
      return false;
    }

    if (selectedStatus !== 'All' && sch.status !== selectedStatus) {
      return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#0A192F] via-[#102A4C] to-[#1E3A8A] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>Dedicated for Nepali Applicants</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
            Scholarships & Grants for Nepali Students in India
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Verified funding schemes from the Indian Embassy in Kathmandu (COMPEX, Golden Jubilee), ICCR cultural exchange programs, and university-level SAARC merit fee concessions up to 100%.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setDownloadModalOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
            >
              <span>Download 50+ Verified Scholarships PDF</span>
              <span>↓</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by scholarship title, provider, or course (e.g. COMPEX, B.Tech, Sharda)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 bg-slate-50/50"
            />
          </div>

          {/* Filter by Type */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:outline-hidden focus:border-blue-600"
            >
              <option value="All">All Categories</option>
              <option value="Embassy of India Scheme">Embassy of India Scheme</option>
              <option value="Indian Government (ICCR)">Indian Government (ICCR)</option>
              <option value="University SAARC Merit">University SAARC Merit</option>
            </select>
          </div>

          {/* Filter by Status */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/50 focus:outline-hidden focus:border-blue-600"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Currently Open</option>
              <option value="Upcoming">Upcoming Soon</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Results Count & Reset */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>
            Found <strong>{filteredScholarships.length}</strong> scholarship programs
          </span>
          {(searchTerm || selectedType !== 'All' || selectedStatus !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedType('All');
                setSelectedStatus('All');
              }}
              className="text-blue-600 font-semibold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Scholarship Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredScholarships.map(sch => {
          const isSaved = savedScholarships.includes(sch.id);
          const isOpen = sch.status === 'Open';
          const isUpcoming = sch.status === 'Upcoming';

          return (
            <div 
              key={sch.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 shadow-xs hover:shadow-lg transition-all duration-300 p-5 sm:p-6 flex flex-col justify-between space-y-5 relative"
            >
              <div className="space-y-3.5">
                {/* Header with Type & Status */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-800 border border-blue-200 inline-block">
                      {sch.type}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-lg leading-snug">
                      {sch.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Provided by: <strong className="text-slate-700">{sch.provider}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      isOpen 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : isUpcoming 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {sch.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleSaveScholarship(sch.id)}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        isSaved 
                          ? 'border-rose-300 bg-rose-50 text-rose-600' 
                          : 'border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50'
                      }`}
                      title={isSaved ? 'Saved' : 'Save scholarship'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Funding / Coverage Highlight */}
                <div className="p-3.5 rounded-xl bg-orange-50/70 border border-orange-200/80 space-y-1">
                  <div className="text-[11px] font-bold text-orange-900 uppercase tracking-wide">
                    Coverage & Value
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    {sch.fundingAmount}
                  </div>
                  <div className="text-xs text-orange-800 font-medium">
                    Type: {sch.coverage}
                  </div>
                </div>

                {/* Brief description */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {sch.description}
                </p>

                {/* Eligible Courses & Dates */}
                <div className="space-y-2 text-xs">
                  <div className="flex flex-wrap gap-1 items-center">
                    <span className="font-semibold text-slate-700">Eligible:</span>
                    {sch.eligibleCourses.slice(0, 3).map((c, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                        {c}
                      </span>
                    ))}
                    {sch.eligibleCourses.length > 3 && (
                      <span className="text-slate-500">+{sch.eligibleCourses.length - 3} more</span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-slate-500 pt-1">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>Opens: {sch.applicationOpeningDate}</span>
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-rose-600">
                      Closes: {sch.applicationClosingDate}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  Verified: {sch.verifiedDate}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setModalScholarship(sch)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    View Criteria & Docs
                  </button>

                  <a
                    href={sch.officialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] flex items-center gap-1 transition-all"
                  >
                    <span>Official Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal with Full Eligibility Criteria & Required Documents Checklist */}
      {modalScholarship && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div 
            className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-7 space-y-6 max-h-[90vh] overflow-y-auto animate-scaleUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900">
                  {modalScholarship.type}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display mt-1">
                  {modalScholarship.title}
                </h2>
                <p className="text-xs text-slate-500">
                  {modalScholarship.provider} • Source: {modalScholarship.officialSource}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalScholarship(null)}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Coverage Summary */}
            <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 space-y-1">
              <span className="text-xs font-bold text-orange-900 uppercase tracking-wide">
                Funding Coverage
              </span>
              <p className="text-sm font-bold text-slate-900">
                {modalScholarship.fundingAmount}
              </p>
              <p className="text-xs text-slate-600">
                {modalScholarship.description}
              </p>
            </div>

            {/* Eligibility Criteria */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Eligibility Criteria</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700">
                {modalScholarship.eligibilityCriteria.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Documents */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Required Documentation Checklist</span>
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {modalScholarship.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-blue-50/50 border border-blue-100 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Notice */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-500 flex items-start gap-2">
              <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>
                <strong>UniSathi Verification Policy:</strong> UniSathi displays verified criteria directly from official circulars. Meeting minimum criteria does not guarantee scholarship selection, which is subject to the respective Embassy or University selection committee.
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setModalScholarship(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                Close
              </button>

              <a
                href={modalScholarship.officialLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] flex items-center gap-2 shadow-xs"
              >
                <span>Go to Official Application Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Community Phone Verification & 50+ Scholarships Download Modal */}
      <CommunityScholarshipDownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
};
