import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Bookmark, 
  Layers, 
  Sparkles, 
  FileText, 
  Settings, 
  LogOut, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Trash2, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { formatCurrency } from '../utils/matching.ts';

export const UserDashboard: React.FC = () => {
  const { 
    currentUser, 
    setCurrentUser, 
    universities, 
    scholarships, 
    savedUniversities, 
    toggleSaveUniversity,
    savedScholarships, 
    toggleSaveScholarship,
    setActiveTab,
    setSelectedUniForModal,
    currency,
    startAdmissionInquiry
  } = useUniSathi();

  const [activeSubTab, setActiveSubTab] = useState<'applications' | 'saved-unis' | 'saved-schols' | 'unimatch' | 'settings'>('applications');

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl border border-slate-200 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center mx-auto">
          <UserIcon className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Student Sign In</h2>
        <p className="text-xs text-slate-500">
          Sign in to access your saved universities, scholarship applications, and UniMatch profile.
        </p>
        <button
          type="button"
          onClick={() => {
            setCurrentUser({
              id: 'usr-nepal-2026',
              name: 'Kshitiz Bhandari',
              email: 'kshitiz.bhandari@gmail.com',
              phone: '+977 9841234567',
              role: 'student',
              cityInNepal: 'Kathmandu',
              currentEducation: 'NEB +2 Science',
              savedUniversityIds: ['uni-vit-vellore', 'uni-chandigarh-cu'],
              savedScholarshipIds: ['sch-compex-embassy'],
              compareListIds: ['uni-vit-vellore', 'uni-chandigarh-cu'],
              inquiries: [],
              isVerified: true
            });
          }}
          className="w-full py-2.5 rounded-xl bg-[#0A192F] text-white text-xs font-bold hover:bg-[#1E3A8A]"
        >
          Sign In as Verified Nepali Student
        </button>
      </div>
    );
  }

  // Get saved university objects
  const savedUniObjects = universities.filter(u => savedUniversities.includes(u.id));
  const savedScholObjects = scholarships.filter(s => savedScholarships.includes(s.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Student Profile Card Header */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#0A192F] to-[#1E3A8A] text-white font-extrabold text-2xl flex items-center justify-center shadow-lg ring-4 ring-slate-100">
            {currentUser.name.charAt(0)}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">
                {currentUser.name}
              </h1>
              {currentUser.isVerified && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {currentUser.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                {currentUser.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-orange-500" />
                {currentUser.cityInNepal || 'Nepal'}
              </span>
            </div>

            <p className="text-xs text-blue-700 font-semibold pt-0.5">
              Current Stream: {currentUser.currentEducation || 'Class 12 / NEB'}
            </p>
          </div>
        </div>

        {/* Quick Action */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('admission')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-xs"
          >
            + Start Admission Inquiry
          </button>
        </div>
      </div>

      {/* Dashboard Sub Navigation Tabs */}
      <div className="border-b border-slate-200 flex gap-2 overflow-x-auto pb-1">
        {[
          { id: 'applications', label: `My Inquiries (${currentUser.inquiries.length})`, icon: <FileText className="w-4 h-4" /> },
          { id: 'saved-unis', label: `Saved Universities (${savedUniObjects.length})`, icon: <Bookmark className="w-4 h-4" /> },
          { id: 'saved-schols', label: `Saved Scholarships (${savedScholObjects.length})`, icon: <Bookmark className="w-4 h-4 text-orange-500" /> },
          { id: 'unimatch', label: 'UniMatch Report', icon: <Sparkles className="w-4 h-4 text-blue-600" /> },
          { id: 'settings', label: 'Account Settings', icon: <Settings className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-colors ${
              activeSubTab === tab.id
                ? 'bg-[#0A192F] text-white font-bold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Subtab 1: Applications */}
      {activeSubTab === 'applications' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Your Admission Inquiries & Status Tracker
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('admission')}
              className="text-xs font-bold text-blue-700 hover:underline"
            >
              Open Full Tracker →
            </button>
          </div>

          {currentUser.inquiries.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
              No inquiries submitted yet. Explore universities and start your inquiry to track your offer letter here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentUser.inquiries.map(inq => (
                <div
                  key={inq.id}
                  className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-slate-400">{inq.id}</span>
                      <h3 className="font-bold text-slate-900 text-base">{inq.selectedUniversityName}</h3>
                      <p className="text-xs text-slate-600">{inq.selectedCourseName}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-orange-100 text-orange-900">
                      {inq.status}
                    </span>
                  </div>

                  {inq.counselorNotes && (
                    <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 text-xs text-blue-900">
                      <strong>Counselor Note:</strong> {inq.counselorNotes}
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
                    <span>Missing Docs: {inq.missingDocumentsCount}</span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('admission')}
                      className="text-blue-700 font-bold hover:underline"
                    >
                      Manage & Upload →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subtab 2: Saved Universities */}
      {activeSubTab === 'saved-unis' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Bookmarked Indian Universities ({savedUniObjects.length})
          </h2>

          {savedUniObjects.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
              No universities saved yet. Click the bookmark icon on any university card to save it for quick review.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedUniObjects.map(uni => (
                <div key={uni.id} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <img src={uni.logoUrl} alt="" className="w-10 h-10 rounded-xl object-cover border" />
                      <button
                        type="button"
                        onClick={() => toggleSaveUniversity(uni.id)}
                        className="p-1 text-rose-500 hover:text-rose-700"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{uni.name}</h3>
                    <p className="text-xs text-slate-500">{uni.city}, {uni.state} • NAAC {uni.naacGrade}</p>
                    <div className="text-xs font-bold text-[#0A192F]">
                      From {formatCurrency(Math.min(...uni.courses.map(c => c.annualTuitionINR)), currency)}/yr
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setSelectedUniForModal(uni)}
                      className="flex-1 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => startAdmissionInquiry(uni)}
                      className="flex-1 py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subtab 3: Saved Scholarships */}
      {activeSubTab === 'saved-schols' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Bookmarked Scholarships ({savedScholObjects.length})
          </h2>

          {savedScholObjects.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 text-xs">
              No scholarships bookmarked yet. Browse our Scholarship directory to save schemes like COMPEX or ICCR.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedScholObjects.map(sch => (
                <div key={sch.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-blue-700 uppercase">{sch.type}</span>
                      <h3 className="font-bold text-slate-900 text-base">{sch.title}</h3>
                      <p className="text-xs text-slate-500">{sch.provider}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveScholarship(sch.id)}
                      className="text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-2.5 rounded-lg bg-orange-50 text-xs font-semibold text-orange-900">
                    {sch.fundingAmount}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t">
                    <span>Deadline: {sch.applicationClosingDate}</span>
                    <a
                      href={sch.officialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 font-bold hover:underline flex items-center gap-1"
                    >
                      <span>Official Link</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Subtab 4: UniMatch Report */}
      {activeSubTab === 'unimatch' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-500" />
              <span>Saved UniMatch Profile Criteria</span>
            </h2>
            <button
              type="button"
              onClick={() => setActiveTab('unimatch')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0A192F] text-white hover:bg-[#1E3A8A]"
            >
              Re-Run UniMatch Engine →
            </button>
          </div>

          {currentUser.savedMatchProfile ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Qualification & Score</span>
                <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                  {currentUser.savedMatchProfile.currentQualification} ({currentUser.savedMatchProfile.percentage}%)
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Target Program</span>
                <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                  {currentUser.savedMatchProfile.preferredDegree} ({currentUser.savedMatchProfile.preferredStream})
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Annual Tuition Budget</span>
                <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                  {formatCurrency(currentUser.savedMatchProfile.annualTuitionBudgetINR, currency)}
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Preferred Indian States</span>
                <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                  {currentUser.savedMatchProfile.preferredStates.join(', ')}
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Hostel Preference</span>
                <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                  {currentUser.savedMatchProfile.hostelPreference}
                </span>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Scholarship Requirement</span>
                <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                  {currentUser.savedMatchProfile.scholarshipNeed}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              No profile saved yet. Take the 2-minute UniMatch questionnaire to save your custom recommendations.
            </p>
          )}
        </div>
      )}

      {/* Subtab 5: Account Settings */}
      {activeSubTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs max-w-xl">
          <h2 className="text-lg font-bold text-slate-900">
            Student Account & Privacy Controls
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={currentUser.name}
                onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                className="w-full p-2.5 rounded-xl border text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={currentUser.email}
                onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                className="w-full p-2.5 rounded-xl border text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="tel"
                value={currentUser.phone}
                onChange={(e) => setCurrentUser({ ...currentUser, phone: e.target.value })}
                className="w-full p-2.5 rounded-xl border text-sm"
              />
            </div>

            <div className="pt-4 border-t flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentUser(null)}
                className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>

              <span className="text-xs text-emerald-700 font-semibold">
                Auto-saved to device storage
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
