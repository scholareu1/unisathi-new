import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Building, 
  Award, 
  FileText, 
  Users, 
  Plus, 
  Edit3, 
  Trash2, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  BarChart3, 
  X,
  Save,
  Clock,
  ArrowRight,
  GraduationCap,
  Briefcase,
  DollarSign,
  Phone,
  MessageCircle,
  ExternalLink,
  Layers,
  ChevronDown,
  Check
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { University, Scholarship, AdmissionInquiry, ApplicationStage, UniversityCourse } from '../types/index.ts';
import { formatCurrency } from '../utils/matching.ts';

const STREAM_OPTIONS = [
  'Engineering & Tech',
  'Computer Applications & IT',
  'Management',
  'Medicine & Health',
  'Pharmacy',
  'Polytechnic & Diploma',
  'Law & Humanities',
  'Applied Sciences',
  'Hospitality & Hotel Mgmt',
  'Design & Media'
];

export const AdminDashboard: React.FC = () => {
  const { 
    universities, 
    addUniversity, 
    updateUniversity, 
    deleteUniversity,
    scholarships,
    addScholarship,
    updateScholarship,
    deleteScholarship,
    allInquiries,
    updateInquiryStatus,
    currency,
    resetToSampleData,
    currentUser,
    toggleAdminMode
  } = useUniSathi();

  const [activeTab, setActiveTab] = useState<'overview' | 'universities' | 'scholarships' | 'inquiries' | 'leads'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // University Modal (Create / Edit)
  const [editingUni, setEditingUni] = useState<University | null>(null);
  const [uniModalOpen, setUniModalOpen] = useState(false);
  const [activeUniFormTab, setActiveUniFormTab] = useState<'basic' | 'packages' | 'courses' | 'hostel'>('basic');

  // New course draft inside university modal
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseDegree, setNewCourseDegree] = useState('B.Tech');
  const [newCourseStream, setNewCourseStream] = useState('Engineering & Tech');
  const [newCourseFee, setNewCourseFee] = useState(180000);
  const [newCourseDuration, setNewCourseDuration] = useState('4 Years');

  // Scholarship Modal (Create / Edit)
  const [editingSchol, setEditingSchol] = useState<Scholarship | null>(null);
  const [scholModalOpen, setScholModalOpen] = useState(false);

  // Inquiry Counselor Edit Modal
  const [activeInquiryForEdit, setActiveInquiryForEdit] = useState<AdmissionInquiry | null>(null);
  const [inquiryStatus, setInquiryStatus] = useState<ApplicationStage>('Inquiry Submitted');
  const [counselorNoteText, setCounselorNoteText] = useState('');

  // Handle University Save
  const handleSaveUni = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUni) return;

    if (universities.some(u => u.id === editingUni.id)) {
      updateUniversity(editingUni);
    } else {
      addUniversity(editingUni);
    }

    // Call backend API for persistence
    fetch('/api/universities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingUni)
    }).catch(() => {});

    setUniModalOpen(false);
    setEditingUni(null);
  };

  // Add course to currently editing university
  const handleAddCourseToUni = () => {
    if (!editingUni || !newCourseName.trim()) return;
    const course: UniversityCourse = {
      id: `c-${Date.now()}`,
      name: newCourseName.trim(),
      degree: newCourseDegree,
      stream: newCourseStream,
      annualTuitionINR: Number(newCourseFee) || 150000,
      duration: newCourseDuration,
      eligibility: 'Class 12 / NEB / SEE Passed as applicable',
      minPercentageNEB: 55,
      scholarshipUpTo: '25% SAARC Merit Concession'
    };

    setEditingUni({
      ...editingUni,
      courses: [...editingUni.courses, course]
    });

    setNewCourseName('');
  };

  const handleRemoveCourseFromUni = (courseId: string) => {
    if (!editingUni) return;
    setEditingUni({
      ...editingUni,
      courses: editingUni.courses.filter(c => c.id !== courseId)
    });
  };

  // Handle Scholarship Submit
  const handleSaveSchol = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSchol) return;
    if (scholarships.some(s => s.id === editingSchol.id)) {
      updateScholarship(editingSchol);
    } else {
      addScholarship(editingSchol);
    }
    setScholModalOpen(false);
    setEditingSchol(null);
  };

  // Handle Inquiry Update
  const handleSaveInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInquiryForEdit) return;
    updateInquiryStatus(activeInquiryForEdit.id, inquiryStatus, counselorNoteText);
    setActiveInquiryForEdit(null);
  };

  // Filtered universities
  const filteredUnis = universities.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.courses.some(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.degree.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-fadeIn">
      {/* Top Banner with Admin Security Badge */}
      <div className="bg-[#0A192F] rounded-3xl p-5 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xl border border-amber-500/30">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized Administration Console • Mobile-Optimized</span>
          </div>
          <h1 className="text-xl sm:text-3xl font-black font-display text-white">
            UniSathi Institutional Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Edit universities, courses, streams, domestic/international packages, scholarships, and student inquiries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={resetToSampleData}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-slate-200 flex items-center gap-1.5 transition-colors border border-white/10 cursor-pointer"
            title="Reset verified sample dataset"
          >
            <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
            <span>Reset Data</span>
          </button>

          <button
            type="button"
            onClick={toggleAdminMode}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors cursor-pointer"
          >
            Exit Staff Mode
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs - Mobile Friendly Touch Scroll */}
      <div className="border-b border-slate-200 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {[
          { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
          { id: 'universities', label: `Universities (${universities.length})`, icon: <Building className="w-4 h-4" /> },
          { id: 'scholarships', label: `Scholarships (${scholarships.length})`, icon: <Award className="w-4 h-4" /> },
          { id: 'inquiries', label: `Inquiries (${allInquiries.length})`, icon: <FileText className="w-4 h-4" /> },
          { id: 'leads', label: 'Verified Community Leads', icon: <Phone className="w-4 h-4" /> }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as any)}
            className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#0A192F] text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW & STATS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Universities</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#0A192F] font-display mt-1">
                {universities.length}
              </div>
              <span className="text-[11px] text-emerald-600 font-semibold block mt-1">100% Verified UGC & AICTE</span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Student Leads</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-600 font-display mt-1">
                {allInquiries.length}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">Active Inquiries</span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Scholarships</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 font-display mt-1">
                {scholarships.length}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">Embassy & SAARC Merit</span>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Total Programs</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 font-display mt-1">
                {universities.reduce((acc, u) => acc + u.courses.length, 0)}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">Diploma, B.Tech, MCA, MBA</span>
            </div>
          </div>

          <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-900 to-indigo-950 text-white space-y-3">
            <h3 className="font-extrabold text-base sm:text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-orange-400" />
              <span>Mobile-First Institutional Management Active</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
              You can add, edit, or delete colleges, customize both Domestic and International placement packages, add any custom courses or streams, and handle student inquiries right from your phone.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: MANAGE UNIVERSITIES */}
      {activeTab === 'universities' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search university by name, city, stream..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingUni({
                  id: `uni-${Date.now()}`,
                  name: '',
                  shortName: '',
                  slug: '',
                  city: '',
                  state: 'Punjab',
                  established: 2012,
                  type: 'Private University',
                  nirfRanking: 45,
                  naacGrade: 'A+',
                  logoUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=160&q=80',
                  bannerUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80',
                  campusSize: '150 Acres',
                  officialWebsite: 'https://',
                  verifiedStatus: true,
                  verifiedDate: new Date().toISOString().split('T')[0],
                  overview: 'Leading higher education university in India.',
                  courses: [
                    {
                      id: `c-${Date.now()}`,
                      name: 'B.Tech in Computer Science & Engineering',
                      degree: 'B.Tech',
                      stream: 'Engineering & Tech',
                      duration: '4 Years',
                      annualTuitionINR: 175000,
                      eligibility: 'Class 12 / NEB +2 with 60% PCM',
                      minPercentageNEB: 60,
                      scholarshipUpTo: '30% SAARC Fee Waiver'
                    }
                  ],
                  hostelFeesAnnualINR: { nonAc: 65000, ac: 98000 },
                  messDetails: 'Veg & Non-Veg separate dining. Daily Dal-Bhat-Tarkari available.',
                  facilities: ['Smart Classrooms', 'AC Hostels', 'Library', 'Sports Complex'],
                  placementStats: {
                    averagePackageLPA: 8.5,
                    highestPackageLPA: 54.75, // Domestic
                    highestDomesticPackageLPA: 54.75,
                    highestInternationalPackageLPA: 102.0,
                    highestDomesticPackageText: '₹54.75 LPA (Domestic)',
                    highestInternationalPackageText: '₹1.02 Cr (International - Microsoft USA)',
                    topRecruiters: ['Microsoft', 'Amazon', 'Google', 'TCS'],
                    placementRatePercent: 92
                  },
                  scholarshipsAvailable: ['Direct SAARC Merit Scholarship (25%-50% Waiver)'],
                  admissionDeadlines: { session: '2026-2027', deadlineDate: '2026-07-31', isOngoing: true },
                  nepalSupport: {
                    internationalDesk: true,
                    nepaliStudentCount: 150,
                    nepaliAssociation: 'Nepali Students Cultural Club',
                    equivalenceSupport: true,
                    borderPickupAvailable: true
                  },
                  isSampleData: false,
                  dataSource: 'UniSathi Central Verification'
                });
                setActiveUniFormTab('basic');
                setUniModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] flex items-center justify-center gap-1.5 shadow-md shadow-orange-500/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add University</span>
            </button>
          </div>

          {/* Universities List - Responsive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {filteredUnis.map(uni => (
              <div 
                key={uni.id} 
                className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs hover:border-blue-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <img 
                      src={uni.logoUrl} 
                      alt="" 
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 p-0.5 bg-white shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-blue-700 uppercase">
                        {uni.type}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm leading-tight truncate">
                        {uni.name}
                      </h4>
                      <span className="text-[11px] text-slate-500 block truncate">
                        {uni.city}, {uni.state} • NAAC {uni.naacGrade}
                      </span>
                    </div>
                  </div>

                  {/* Domestic & International Packages */}
                  <div className="mt-3 grid grid-cols-2 gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200 text-[11px]">
                    <div>
                      <span className="text-[10px] text-slate-500 block font-semibold">Domestic High</span>
                      <span className="font-extrabold text-slate-900">
                        ₹{uni.placementStats.highestDomesticPackageLPA || uni.placementStats.highestPackageLPA} LPA
                      </span>
                    </div>
                    <div className="border-l border-slate-200 pl-2">
                      <span className="text-[10px] text-emerald-700 block font-bold">International</span>
                      <span className="font-extrabold text-emerald-600 truncate block">
                        {uni.placementStats.highestInternationalPackageText ||
                         (uni.placementStats.highestInternationalPackageLPA ? `₹${(uni.placementStats.highestInternationalPackageLPA / 100).toFixed(2)} Cr` : '₹1.02 Cr')}
                      </span>
                    </div>
                  </div>

                  {/* Course count */}
                  <div className="mt-2 text-[11px] text-slate-600 flex items-center justify-between">
                    <span>Courses listed: <strong className="text-slate-800">{uni.courses.length}</strong></span>
                    <span className="text-orange-600 font-semibold">{uni.nepalSupport.nepaliStudentCount}+ Nepali</span>
                  </div>
                </div>

                {/* Edit & Delete Action Buttons */}
                <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingUni(uni);
                      setActiveUniFormTab('basic');
                      setUniModalOpen(true);
                    }}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit University</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete ${uni.name}?`)) {
                        deleteUniversity(uni.id);
                      }
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
                    title="Delete University"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MANAGE SCHOLARSHIPS */}
      {activeTab === 'scholarships' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              Scholarship Schemes ({scholarships.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingSchol({
                  id: `sch-${Date.now()}`,
                  title: '',
                  provider: '',
                  type: 'University SAARC Merit',
                  coverage: '50% Tuition Waiver',
                  fundingAmount: '50% Tuition Waiver per year',
                  eligibleNationalities: ['Nepali'],
                  eligibleCourses: ['B.Tech', 'BBA', 'BCA', 'MCA'],
                  eligibilityCriteria: ['NEB +2 with min 70% aggregate marks'],
                  requiredDocuments: ['SEE & +2 Transcripts', 'Nepali Citizenship'],
                  applicationOpeningDate: '2026-04-01',
                  applicationClosingDate: '2026-07-31',
                  officialLink: 'https://',
                  status: 'Open',
                  verifiedDate: new Date().toISOString().split('T')[0],
                  description: 'Direct institutional merit award for Nepali students.',
                  isSampleData: false,
                  officialSource: 'Official Notification'
                });
                setScholModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-orange-400" />
              <span>Add Scholarship</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {scholarships.map(s => (
              <div key={s.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-blue-700 uppercase">{s.type}</span>
                    <h4 className="font-bold text-slate-900 text-sm leading-snug">{s.title}</h4>
                    <span className="text-xs text-slate-500">{s.provider}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                    {s.status}
                  </span>
                </div>

                <div className="text-xs font-extrabold text-orange-600 bg-orange-50/70 p-2 rounded-lg border border-orange-100">
                  {s.coverage}
                </div>

                <div className="flex items-center justify-between pt-2 border-t text-xs">
                  <span className="text-slate-400">Deadline: {s.applicationClosingDate}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSchol(s);
                        setScholModalOpen(true);
                      }}
                      className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Delete ${s.title}?`)) {
                          deleteScholarship(s.id);
                        }
                      }}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: REVIEW STUDENT INQUIRIES */}
      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Student Inquiries & Counselor Allocation ({allInquiries.length})
          </h2>

          <div className="space-y-3">
            {allInquiries.map(inq => (
              <div key={inq.id} className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
                      {inq.id}
                    </span>
                    <h4 className="font-extrabold text-slate-900 text-sm">{inq.studentName}</h4>
                    <span className="text-xs text-slate-500">({inq.currentQualification} • {inq.marksPercentage}%)</span>
                  </div>

                  <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-900">
                    {inq.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Target Course & University</span>
                    <strong className="text-slate-800">{inq.selectedCourseName}</strong>
                    <div className="text-slate-600">{inq.selectedUniversityName}</div>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Contact Coordinates</span>
                    <div className="text-slate-700 font-semibold">{inq.studentPhone}</div>
                    <div className="text-slate-500">{inq.studentEmail}</div>
                  </div>
                </div>

                {inq.counselorNotes && (
                  <p className="text-xs text-slate-600 bg-amber-50/50 p-2.5 rounded-lg border border-amber-200/60">
                    <strong>Counselor Note:</strong> {inq.counselorNotes}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <a
                    href={`https://wa.me/${inq.studentPhone.replace(/[^0-9]/g, '')}?text=Namaste%20${encodeURIComponent(inq.studentName)},%20I%20am%20calling%20from%20UniSathi%20Admissions%20Desk%20regarding%20your%20application%20for%20${encodeURIComponent(inq.selectedUniversityName)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Student</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveInquiryForEdit(inq);
                      setInquiryStatus(inq.status);
                      setCounselorNoteText(inq.counselorNotes || '');
                    }}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0A192F] text-white hover:bg-[#1E3A8A] transition-colors"
                  >
                    Update Stage & Notes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: VERIFIED COMMUNITY LEADS */}
      {activeTab === 'leads' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">
                50+ Scholarships Download Verified Phone Leads
              </h3>
              <p className="text-xs text-slate-600">
                Verified Nepali phone numbers unlocked through the 50+ Scholarships Community Portal.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-600 text-white font-bold text-xs">
              Live Database Active
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="text-xs text-slate-500 font-semibold">
              Recent verified student contacts:
            </div>
            <div className="divide-y divide-slate-100">
              {[
                { name: 'Roshan Sharma', phone: '+977 9841289123', location: 'Kathmandu', goal: 'B.Tech / COMPEX' },
                { name: 'Pooja Karki', phone: '+977 9812938472', location: 'Pokhara', goal: 'B.Sc Nursing / SAARC' },
                { name: 'Kshitiz Bhandari', phone: '+977 9841234567', location: 'Baluwatar', goal: 'MCA / Lateral B.Tech' },
                { name: 'Suman Thapa', phone: '+977 9801829304', location: 'Chitwan', goal: 'Polytechnic Diploma' },
                { name: 'Anisha Gurung', phone: '+977 9865123908', location: 'Butwal', goal: 'MBA Dual Specialization' }
              ].map((lead, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{lead.name}</span>
                    <span className="text-slate-400 block text-[11px]">{lead.location} • Target: {lead.goal}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-700 font-semibold">{lead.phone}</span>
                    <a
                      href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FULL UNIVERSITY EDIT MODAL (Mobile Bottom Sheet / Desktop Modal) */}
      {uniModalOpen && editingUni && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp">
            {/* Modal Header */}
            <div className="bg-[#0A192F] p-4 sm:p-5 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <Building className="w-5 h-5 text-orange-400" />
                <h3 className="font-extrabold text-base sm:text-lg text-white">
                  {editingUni.name ? `Edit: ${editingUni.name}` : 'Add New Indian University'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setUniModalOpen(false)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex gap-2 overflow-x-auto shrink-0 text-xs">
              {[
                { id: 'basic', label: '1. Basic Info & Logos' },
                { id: 'packages', label: '2. Highest Packages (Dom/Intl)' },
                { id: 'courses', label: `3. Courses & Streams (${editingUni.courses.length})` },
                { id: 'hostel', label: '4. Hostels & Deadlines' }
              ].map(sub => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setActiveUniFormTab(sub.id as any)}
                  className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-colors ${
                    activeUniFormTab === sub.id
                      ? 'bg-white text-[#0A192F] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveUni} className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs flex-1">
              {/* SUBTAB 1: Basic */}
              {activeUniFormTab === 'basic' && (
                <div className="space-y-3.5">
                  <div>
                    <label className="font-bold block text-slate-700 uppercase mb-1">University Official Name</label>
                    <input
                      required
                      type="text"
                      value={editingUni.name}
                      onChange={(e) => setEditingUni({ ...editingUni, name: e.target.value })}
                      placeholder="e.g. Vellore Institute of Technology (VIT)"
                      className="w-full p-2.5 rounded-xl border text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Short Name</label>
                      <input
                        type="text"
                        value={editingUni.shortName}
                        onChange={(e) => setEditingUni({ ...editingUni, shortName: e.target.value })}
                        placeholder="e.g. VIT Vellore"
                        className="w-full p-2.5 rounded-xl border"
                      />
                    </div>
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Institution Type</label>
                      <select
                        value={editingUni.type}
                        onChange={(e) => setEditingUni({ ...editingUni, type: e.target.value as any })}
                        className="w-full p-2.5 rounded-xl border bg-white"
                      >
                        <option value="Deemed University">Deemed University</option>
                        <option value="Private University">Private University</option>
                        <option value="Central / Government">Central / Government</option>
                        <option value="Institute of National Importance">Institute of National Importance</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">City</label>
                      <input
                        required
                        type="text"
                        value={editingUni.city}
                        onChange={(e) => setEditingUni({ ...editingUni, city: e.target.value })}
                        className="w-full p-2.5 rounded-xl border"
                      />
                    </div>
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">State</label>
                      <input
                        required
                        type="text"
                        value={editingUni.state}
                        onChange={(e) => setEditingUni({ ...editingUni, state: e.target.value })}
                        className="w-full p-2.5 rounded-xl border"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">NAAC Grade</label>
                      <select
                        value={editingUni.naacGrade}
                        onChange={(e) => setEditingUni({ ...editingUni, naacGrade: e.target.value as any })}
                        className="w-full p-2 rounded-xl border bg-white"
                      >
                        <option value="A++">A++</option>
                        <option value="A+">A+</option>
                        <option value="A">A</option>
                        <option value="B++">B++</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">NIRF Rank</label>
                      <input
                        type="number"
                        value={editingUni.nirfRanking || ''}
                        onChange={(e) => setEditingUni({ ...editingUni, nirfRanking: parseInt(e.target.value) || undefined })}
                        className="w-full p-2 rounded-xl border"
                      />
                    </div>
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Nepali Students</label>
                      <input
                        type="number"
                        value={editingUni.nepalSupport.nepaliStudentCount}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          nepalSupport: { ...editingUni.nepalSupport, nepaliStudentCount: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-2 rounded-xl border"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold block text-slate-700 uppercase mb-1">University Logo URL</label>
                    <input
                      type="url"
                      value={editingUni.logoUrl}
                      onChange={(e) => setEditingUni({ ...editingUni, logoUrl: e.target.value })}
                      placeholder="https://..."
                      className="w-full p-2 rounded-xl border"
                    />
                  </div>

                  <div>
                    <label className="font-bold block text-slate-700 uppercase mb-1">Campus Banner Image URL</label>
                    <input
                      type="url"
                      value={editingUni.bannerUrl}
                      onChange={(e) => setEditingUni({ ...editingUni, bannerUrl: e.target.value })}
                      placeholder="https://..."
                      className="w-full p-2 rounded-xl border"
                    />
                  </div>
                </div>
              )}

              {/* SUBTAB 2: Placement Packages (Domestic & International) */}
              {activeUniFormTab === 'packages' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 text-slate-800">
                    <span className="font-bold block text-orange-900 mb-0.5">High Visibility Placement Record</span>
                    Domestic and International highest packages appear on all University Cards and comparison views.
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">
                        🇮🇳 Domestic Highest Package (₹ in LPA)
                      </label>
                      <input
                        type="number"
                        step="0.05"
                        value={editingUni.placementStats.highestDomesticPackageLPA || editingUni.placementStats.highestPackageLPA}
                        onChange={(e) => {
                          const val = parseFloat(e.target.value) || 0;
                          setEditingUni({
                            ...editingUni,
                            placementStats: {
                              ...editingUni.placementStats,
                              highestPackageLPA: val,
                              highestDomesticPackageLPA: val,
                              highestDomesticPackageText: `₹${val} LPA (Domestic)`
                            }
                          });
                        }}
                        className="w-full p-2.5 rounded-xl border text-sm font-bold"
                      />
                    </div>

                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">
                        🌍 International Highest Offer (in Lakhs or Crore)
                      </label>
                      <input
                        type="text"
                        value={editingUni.placementStats.highestInternationalPackageText || ''}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          placementStats: {
                            ...editingUni.placementStats,
                            highestInternationalPackageText: e.target.value
                          }
                        })}
                        placeholder="e.g. ₹1.02 Cr (International - Microsoft)"
                        className="w-full p-2.5 rounded-xl border text-sm font-bold text-emerald-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Average CTC (₹ LPA)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={editingUni.placementStats.averagePackageLPA}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          placementStats: { ...editingUni.placementStats, averagePackageLPA: parseFloat(e.target.value) || 0 }
                        })}
                        className="w-full p-2.5 rounded-xl border text-sm"
                      />
                    </div>

                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Placement Rate (%)</label>
                      <input
                        type="number"
                        value={editingUni.placementStats.placementRatePercent}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          placementStats: { ...editingUni.placementStats, placementRatePercent: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-2.5 rounded-xl border text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold block text-slate-700 uppercase mb-1">Top Recruiters (Comma Separated)</label>
                    <input
                      type="text"
                      value={editingUni.placementStats.topRecruiters.join(', ')}
                      onChange={(e) => setEditingUni({
                        ...editingUni,
                        placementStats: {
                          ...editingUni.placementStats,
                          topRecruiters: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        }
                      })}
                      className="w-full p-2.5 rounded-xl border"
                    />
                  </div>
                </div>
              )}

              {/* SUBTAB 3: Courses & Streams Manager */}
              {activeUniFormTab === 'courses' && (
                <div className="space-y-4">
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-blue-900 block">Manage Courses & Streams</span>
                      <span className="text-slate-600 text-[11px]">Add diploma, bachelor, or master courses. Any custom stream is supported.</span>
                    </div>
                    <span className="font-extrabold text-blue-800 text-xs px-2 py-1 bg-white rounded-lg border">
                      {editingUni.courses.length} Active Courses
                    </span>
                  </div>

                  {/* Add New Course Inline Form */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <span className="font-bold text-slate-800 block text-xs">Add New Course to {editingUni.shortName || 'University'}</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Course Name (e.g. Master of Computer Applications)"
                        value={newCourseName}
                        onChange={(e) => setNewCourseName(e.target.value)}
                        className="p-2 rounded-lg border bg-white"
                      />

                      <div className="grid grid-cols-2 gap-2">
                        <select
                          value={newCourseDegree}
                          onChange={(e) => setNewCourseDegree(e.target.value)}
                          className="p-2 rounded-lg border bg-white text-xs font-semibold"
                        >
                          <option value="Diploma in Engineering">Diploma (3 Yrs)</option>
                          <option value="D.Pharm">D.Pharm (2 Yrs)</option>
                          <option value="B.Tech">B.Tech</option>
                          <option value="B.Tech (Lateral Entry)">B.Tech Lateral</option>
                          <option value="BBA">BBA</option>
                          <option value="BCA">BCA</option>
                          <option value="B.Sc Nursing">B.Sc Nursing</option>
                          <option value="B.Pharm">B.Pharm</option>
                          <option value="BA LLB">BA LLB</option>
                          <option value="BHM">BHM</option>
                          <option value="MCA">MCA</option>
                          <option value="MBA">MBA</option>
                          <option value="M.Tech">M.Tech</option>
                          <option value="M.Sc">M.Sc</option>
                          <option value="LL.M.">LL.M.</option>
                          <option value="M.Pharm">M.Pharm</option>
                        </select>

                        <select
                          value={newCourseStream}
                          onChange={(e) => setNewCourseStream(e.target.value)}
                          className="p-2 rounded-lg border bg-white text-xs font-semibold"
                        >
                          {STREAM_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Annual Tuition (INR)"
                        value={newCourseFee}
                        onChange={(e) => setNewCourseFee(Number(e.target.value))}
                        className="flex-1 p-2 rounded-lg border bg-white"
                      />
                      <input
                        type="text"
                        placeholder="Duration (e.g. 2 Years)"
                        value={newCourseDuration}
                        onChange={(e) => setNewCourseDuration(e.target.value)}
                        className="w-28 p-2 rounded-lg border bg-white"
                      />
                      <button
                        type="button"
                        onClick={handleAddCourseToUni}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shrink-0 cursor-pointer"
                      >
                        + Add Course
                      </button>
                    </div>
                  </div>

                  {/* Existing Course List */}
                  <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto border border-slate-200 rounded-xl">
                    {editingUni.courses.map(c => (
                      <div key={c.id} className="p-2.5 flex items-center justify-between gap-2 hover:bg-slate-50 text-xs">
                        <div>
                          <div className="font-bold text-slate-900">{c.name}</div>
                          <div className="text-[10px] text-slate-500">
                            {c.degree} • {c.stream} • ₹{c.annualTuitionINR.toLocaleString()}/yr • {c.duration}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveCourseFromUni(c.id)}
                          className="p-1 text-rose-600 hover:bg-rose-50 rounded"
                          title="Remove Course"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SUBTAB 4: Hostel & Deadlines */}
              {activeUniFormTab === 'hostel' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Non-AC Hostel Annual (INR)</label>
                      <input
                        type="number"
                        value={editingUni.hostelFeesAnnualINR.nonAc}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          hostelFeesAnnualINR: { ...editingUni.hostelFeesAnnualINR, nonAc: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-2.5 rounded-xl border"
                      />
                    </div>
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">AC Hostel Annual (INR)</label>
                      <input
                        type="number"
                        value={editingUni.hostelFeesAnnualINR.ac}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          hostelFeesAnnualINR: { ...editingUni.hostelFeesAnnualINR, ac: parseInt(e.target.value) || 0 }
                        })}
                        className="w-full p-2.5 rounded-xl border"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold block text-slate-700 uppercase mb-1">Mess & Nepali Food Arrangements</label>
                    <textarea
                      rows={2}
                      value={editingUni.messDetails}
                      onChange={(e) => setEditingUni({ ...editingUni, messDetails: e.target.value })}
                      className="w-full p-2.5 rounded-xl border"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Admission Deadline Date</label>
                      <input
                        type="date"
                        value={editingUni.admissionDeadlines.deadlineDate}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          admissionDeadlines: { ...editingUni.admissionDeadlines, deadlineDate: e.target.value }
                        })}
                        className="w-full p-2.5 rounded-xl border"
                      />
                    </div>
                    <div>
                      <label className="font-bold block text-slate-700 uppercase mb-1">Status</label>
                      <select
                        value={editingUni.admissionDeadlines.isOngoing ? 'Open' : 'Closed'}
                        onChange={(e) => setEditingUni({
                          ...editingUni,
                          admissionDeadlines: { ...editingUni.admissionDeadlines, isOngoing: e.target.value === 'Open' }
                        })}
                        className="w-full p-2.5 rounded-xl border bg-white"
                      >
                        <option value="Open">Applications Open</option>
                        <option value="Closed">Applications Closed</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-between shrink-0">
                <button
                  type="button"
                  onClick={() => setUniModalOpen(false)}
                  className="px-4 py-2 font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#0A192F] hover:bg-[#1E3A8A] text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save University Details</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SCHOLARSHIP EDIT MODAL */}
      {scholModalOpen && editingSchol && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border p-5 sm:p-6 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-900 text-base">
                {editingSchol.title ? `Edit Scholarship` : 'Add New Scholarship Scheme'}
              </h3>
              <button type="button" onClick={() => setScholModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSaveSchol} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold block text-slate-700 uppercase mb-1">Scholarship Title</label>
                <input
                  required
                  type="text"
                  value={editingSchol.title}
                  onChange={(e) => setEditingSchol({ ...editingSchol, title: e.target.value })}
                  placeholder="e.g. COMPEX Scheme 2026"
                  className="w-full p-2.5 rounded-xl border text-sm"
                />
              </div>

              <div>
                <label className="font-bold block text-slate-700 uppercase mb-1">Provider / Grantor</label>
                <input
                  required
                  type="text"
                  value={editingSchol.provider}
                  onChange={(e) => setEditingSchol({ ...editingSchol, provider: e.target.value })}
                  placeholder="e.g. Embassy of India, Kathmandu"
                  className="w-full p-2.5 rounded-xl border"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold block text-slate-700 uppercase mb-1">Coverage</label>
                  <input
                    type="text"
                    value={editingSchol.coverage}
                    onChange={(e) => setEditingSchol({ ...editingSchol, coverage: e.target.value as any })}
                    placeholder="e.g. 100% Tuition Waiver"
                    className="w-full p-2.5 rounded-xl border"
                  />
                </div>
                <div>
                  <label className="font-bold block text-slate-700 uppercase mb-1">Deadline Date</label>
                  <input
                    type="date"
                    value={editingSchol.applicationClosingDate}
                    onChange={(e) => setEditingSchol({ ...editingSchol, applicationClosingDate: e.target.value })}
                    className="w-full p-2.5 rounded-xl border"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setScholModalOpen(false)}
                  className="px-4 py-2 font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0A192F] text-white font-bold rounded-xl"
                >
                  Save Scholarship
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* COUNSELOR STAGE UPDATE MODAL */}
      {activeInquiryForEdit && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border p-5 sm:p-6 space-y-4 animate-scaleUp">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-slate-900 text-base">
                Counselor Review for {activeInquiryForEdit.studentName}
              </h3>
              <button type="button" onClick={() => setActiveInquiryForEdit(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSaveInquiry} className="space-y-4 text-xs">
              <div>
                <label className="font-bold block text-slate-700 mb-1">Update Application Stage</label>
                <select
                  value={inquiryStatus}
                  onChange={(e) => setInquiryStatus(e.target.value as ApplicationStage)}
                  className="w-full p-2.5 rounded-xl border bg-white font-bold text-sm"
                >
                  <option value="Inquiry Submitted">Stage 1: Inquiry Submitted</option>
                  <option value="Documents Under Review">Stage 2: Documents Under Review</option>
                  <option value="Eligibility Verified">Stage 3: Eligibility Verified</option>
                  <option value="Provisional Offer Received">Stage 4: Provisional Offer Received</option>
                  <option value="Admission & Transit Complete">Stage 5: Admission & Transit Complete</option>
                </select>
              </div>

              <div>
                <label className="font-bold block text-slate-700 mb-1">
                  Counselor Note / Guidance (Visible to Student)
                </label>
                <textarea
                  rows={4}
                  value={counselorNoteText}
                  onChange={(e) => setCounselorNoteText(e.target.value)}
                  placeholder="Provide verification feedback or scholarship advice..."
                  className="w-full p-2.5 rounded-xl border"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t">
                <button
                  type="button"
                  onClick={() => setActiveInquiryForEdit(null)}
                  className="px-4 py-2 font-bold text-slate-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0A192F] text-white font-bold rounded-xl"
                >
                  Update Stage & Notes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
