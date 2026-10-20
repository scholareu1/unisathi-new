import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Building, 
  GraduationCap, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Info, 
  ArrowRight,
  Eye,
  Trash2,
  Lock,
  ChevronRight
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { AdmissionInquiry, DocumentUploadItem, ApplicationStage } from '../types/index.ts';

export const AdmissionAssistanceView: React.FC = () => {
  const { 
    universities, 
    inquiryPreselected, 
    currentUser, 
    submitInquiry, 
    allInquiries,
    uploadDocumentToInquiry,
    setSelectedUniForModal 
  } = useUniSathi();

  // Mode: 'new' or 'tracking'
  const [viewMode, setViewMode] = useState<'new' | 'tracking'>('new');

  // Form states
  const [selectedUniId, setSelectedUniId] = useState<string>(
    inquiryPreselected.uni?.id || universities[0]?.id || ''
  );

  const selectedUni = universities.find(u => u.id === selectedUniId) || universities[0];

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    inquiryPreselected.course?.id || selectedUni?.courses[0]?.id || ''
  );

  const [studentName, setStudentName] = useState(currentUser?.name || '');
  const [studentEmail, setStudentEmail] = useState(currentUser?.email || 'student@unisathi.student');
  const [studentPhone, setStudentPhone] = useState(currentUser?.phone || '+977 9800000000');
  const [permanentAddress, setPermanentAddress] = useState(currentUser?.cityInNepal ? `Ward 3, ${currentUser.cityInNepal}, Nepal` : 'Kathmandu, Nepal');
  const [currentQualification, setCurrentQualification] = useState('NEB +2 Science');
  const [marksPercentage, setMarksPercentage] = useState(76.0);
  const [consentGiven, setConsentGiven] = useState(true);
  const [submittedSuccessId, setSubmittedSuccessId] = useState<string | null>(null);

  // Synchronize when inquiryPreselected changes (e.g. from compare view or university card)
  React.useEffect(() => {
    if (inquiryPreselected.uni) {
      setSelectedUniId(inquiryPreselected.uni.id);
      if (inquiryPreselected.course) {
        setSelectedCourseId(inquiryPreselected.course.id);
      } else if (inquiryPreselected.uni.courses.length > 0) {
        setSelectedCourseId(inquiryPreselected.uni.courses[0].id);
      }
      setViewMode('new');
    }
  }, [inquiryPreselected]);

  // Document checklist default
  const defaultDocs: DocumentUploadItem[] = [
    { id: 'doc-see', name: 'SEE / Class 10 Marksheet & Character Certificate', description: 'Certified copy of SEE marksheet', required: true, status: 'Not Uploaded' },
    { id: 'doc-12-trans', name: 'Class 12 (NEB) Transcript / Grade-sheet', description: 'Showing subject-wise marks or internet result copy', required: true, status: 'Not Uploaded' },
    { id: 'doc-cit', name: 'Nepali Citizenship Certificate or Passport', description: 'Front & back scan of Nagarikta or Passport info page', required: true, status: 'Not Uploaded' },
    { id: 'doc-photo', name: 'Passport Size Color Photograph', description: 'Recent photograph with white background', required: true, status: 'Not Uploaded' },
    { id: 'doc-migr', name: 'Migration / Transfer Certificate', description: 'Required before final university registration', required: false, status: 'Not Uploaded' }
  ];

  const [documents, setDocuments] = useState<DocumentUploadItem[]>(defaultDocs);

  // Simulated local file upload
  const handleSimulateUpload = (docId: string) => {
    setDocuments(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          status: 'Uploaded',
          fileName: `${d.name.split(' ')[0]}_Scanned_Doc.pdf`,
          fileSize: '1.4 MB',
          uploadedAt: new Date().toLocaleDateString('en-GB')
        };
      }
      return d;
    }));
  };

  const handleRemoveDoc = (docId: string) => {
    setDocuments(prev => prev.map(d => {
      if (d.id === docId) {
        return {
          ...d,
          status: 'Not Uploaded',
          fileName: undefined,
          fileSize: undefined,
          uploadedAt: undefined
        };
      }
      return d;
    }));
  };

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentGiven) return;

    const courseObj = selectedUni?.courses.find(c => c.id === selectedCourseId) || selectedUni?.courses[0];

    const inquiryPayload = {
      userId: currentUser?.id || 'usr-guest-nepali',
      studentName: studentName.trim() || 'Nepali Applicant',
      studentEmail: studentEmail.trim() || 'applicant@gmail.com',
      studentPhone: studentPhone.trim() || '+977 9800000000',
      permanentAddressNepal: permanentAddress.trim() || 'Kathmandu, Nepal',
      selectedUniversityId: selectedUni.id,
      selectedUniversityName: selectedUni.name,
      selectedCourseId: courseObj ? courseObj.id : 'course-gen',
      selectedCourseName: courseObj ? courseObj.name : 'Bachelor Program',
      currentQualification,
      marksPercentage,
      status: 'Inquiry Submitted' as ApplicationStage,
      counselorNotes: 'Welcome to UniSathi! Your admission inquiry has been assigned to Senior Counselor Ankit. We are reviewing your eligibility for SAARC scholarships.',
      documents,
      consentGiven
    };

    submitInquiry(inquiryPayload);
    setSubmittedSuccessId('INQ-SUCCESS');
    setViewMode('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find user's inquiries or all demo inquiries
  const userInquiries = currentUser?.inquiries && currentUser.inquiries.length > 0 
    ? currentUser.inquiries 
    : allInquiries;

  const stages: ApplicationStage[] = [
    'Inquiry Submitted',
    'Documents Under Review',
    'Eligibility Verified',
    'Provisional Offer Received',
    'Admission & Transit Complete'
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#0A192F] via-[#102A4C] to-[#1E3A8A] rounded-3xl p-6 sm:p-10 text-white relative shadow-xl overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
            <span>100% Free Guided Service for Nepali Students</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Online Admission Assistance & Document Verification
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Begin your admission inquiry with top Indian universities. Our Kathmandu and Delhi counselors verify your NEB eligibility, calculate your SAARC tuition waiver, and guide you through the official university offer letter process.
          </p>

          {/* Toggle View Mode */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setViewMode('new')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                viewMode === 'new'
                  ? 'bg-[#F97316] text-white shadow-md'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              Start New Admission Inquiry
            </button>

            <button
              type="button"
              onClick={() => setViewMode('tracking')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'tracking'
                  ? 'bg-white text-[#0A192F] shadow-md'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              <span>Track Active Applications ({userInquiries.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* VIEW MODE 1: Start New Inquiry Form */}
      {viewMode === 'new' ? (
        <form onSubmit={handleSubmitInquiry} className="space-y-8 animate-fadeIn">
          {/* Important Distinction Notice (Prompt Requirement #8) */}
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-300 text-amber-950 text-xs sm:text-sm space-y-1">
            <div className="font-bold flex items-center gap-2 text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0" />
              <span>UniSathi Transparency Disclosure</span>
            </div>
            <p className="leading-relaxed">
              Submitting this form begins a <strong>pre-admission inquiry and eligibility verification with UniSathi’s counseling desk</strong>. An inquiry is distinct from an official university enrollment. We do not claim your application has reached a university until official eligibility verification is complete and your provisional offer is confirmed by the university registrar.
            </p>
          </div>

          {/* Card 1: University and Program Selection */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-blue-600" />
                <span>1. Target University & Course</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select University
                </label>
                <select
                  value={selectedUniId}
                  onChange={(e) => {
                    setSelectedUniId(e.target.value);
                    const newUni = universities.find(u => u.id === e.target.value);
                    if (newUni && newUni.courses.length > 0) {
                      setSelectedCourseId(newUni.courses[0].id);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-blue-600"
                >
                  {universities.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.city}, {u.state})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Select Program / Degree
                </label>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:border-blue-600"
                >
                  {selectedUni?.courses.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.degree}) - ₹{c.annualTuitionINR.toLocaleString()}/yr
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* University snapshot pill */}
            {selectedUni && (
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <img src={selectedUni.logoUrl} alt="" className="w-8 h-8 rounded-lg object-cover" />
                  <div>
                    <span className="font-bold text-slate-900">{selectedUni.name}</span>
                    <span className="text-slate-500 block">NAAC {selectedUni.naacGrade} • {selectedUni.nepalSupport.nepaliStudentCount}+ Nepali Students</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUniForModal(selectedUni)}
                  className="text-blue-700 font-bold hover:underline"
                >
                  View University Profile →
                </button>
              </div>
            )}
          </div>

          {/* Card 2: Student Details & Academic Credentials */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-orange-500" />
                <span>2. Applicant Details (As per Nepali Citizenship)</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name (English)
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Kshitiz Bhandari"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="e.g. applicant@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="+977 98XXXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600"
                />
                <span className="text-[10px] text-slate-400">Nepal (+977) or India (+91)</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Permanent Address in Nepal
                </label>
                <input
                  type="text"
                  required
                  value={permanentAddress}
                  onChange={(e) => setPermanentAddress(e.target.value)}
                  placeholder="e.g. Ward 4, Pokhara, Kaski, Gandaki Province"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Highest Qualification
                </label>
                <select
                  value={currentQualification}
                  onChange={(e) => setCurrentQualification(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="NEB +2 Science">NEB +2 Science (PCM/PCB)</option>
                  <option value="NEB +2 Management">NEB +2 Management</option>
                  <option value="NEB +2 Humanities">NEB +2 Humanities</option>
                  <option value="CBSE 12th">CBSE Class 12</option>
                  <option value="A-Levels">A-Levels</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Class 12 / NEB Aggregate (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="40"
                  max="100"
                  required
                  value={marksPercentage}
                  onChange={(e) => setMarksPercentage(parseFloat(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Card 3: Document Checklist & Secure Uploads */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  <span>3. Document Checklist & Secure Uploads</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Upload clear scans or photos of your academic credentials. PDFs or JPGs accepted.
                </p>
              </div>
              <div className="text-xs text-slate-500 font-semibold">
                Uploaded: {documents.filter(d => d.status === 'Uploaded').length}/{documents.length}
              </div>
            </div>

            <div className="space-y-3">
              {documents.map(doc => {
                const isUploaded = doc.status === 'Uploaded';
                return (
                  <div
                    key={doc.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs sm:text-sm">
                          {doc.name}
                        </span>
                        {doc.required ? (
                          <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                            Required
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                            Optional for inquiry
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{doc.description}</p>
                      {isUploaded && (
                        <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold pt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{doc.fileName} ({doc.fileSize})</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isUploaded ? (
                        <button
                          type="button"
                          onClick={() => handleRemoveDoc(doc.id)}
                          className="px-3 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-1 font-semibold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Replace</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSimulateUpload(doc.id)}
                          className="px-4 py-2 rounded-xl text-xs font-bold text-[#0A192F] bg-white border border-slate-300 hover:bg-slate-100 shadow-xs flex items-center gap-1.5"
                        >
                          <Upload className="w-3.5 h-3.5 text-blue-600" />
                          <span>Upload File</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Consent & Submission Notice */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
                className="mt-1 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
              />
              <span className="text-xs text-slate-700 leading-relaxed">
                I hereby authorize UniSathi’s certified admissions team to review my academic credentials, assess my eligibility for the selected Indian university course and SAARC fee concessions, and contact me via phone, email, or WhatsApp. I understand that submitting this inquiry does not constitute official final university enrollment until certified offer letters are issued.
              </span>
            </label>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={!consentGiven}
                className={`px-8 py-3 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
                  consentGiven
                    ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-orange-500/25'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Submit Admission Inquiry to UniSathi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </form>
      ) : (
        /* VIEW MODE 2: Application Status Tracking */
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
                Your Active Admission Inquiries ({userInquiries.length})
              </h2>
              <p className="text-xs text-slate-500">
                Track status updates, counselor review notes, and upload remaining documents.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setViewMode('new')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A]"
            >
              + New Inquiry
            </button>
          </div>

          {userInquiries.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-6">
              <p className="text-sm text-slate-500">No inquiries found yet.</p>
              <button
                type="button"
                onClick={() => setViewMode('new')}
                className="mt-3 text-xs font-bold text-orange-600 hover:underline"
              >
                Start your first admission inquiry →
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {userInquiries.map(inquiry => {
                const currentStageIdx = stages.indexOf(inquiry.status);

                return (
                  <div
                    key={inquiry.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 space-y-6"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                            {inquiry.id}
                          </span>
                          <span className="text-xs text-slate-400">
                            Submitted on {new Date(inquiry.createdAt).toLocaleDateString('en-GB')}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mt-1">
                          {inquiry.selectedUniversityName}
                        </h3>
                        <p className="text-xs text-slate-600 font-medium">
                          Program: <strong className="text-slate-800">{inquiry.selectedCourseName}</strong>
                        </p>
                      </div>

                      <div className="text-left sm:text-right">
                        <span className="text-[11px] text-slate-400 block">Current Stage</span>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-900 inline-block mt-0.5">
                          {inquiry.status}
                        </span>
                      </div>
                    </div>

                    {/* Stage Progression Bar */}
                    <div className="py-2">
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {stages.map((st, sIdx) => {
                          const isDone = sIdx <= currentStageIdx;
                          const isCurrent = sIdx === currentStageIdx;

                          return (
                            <div
                              key={st}
                              className={`p-2.5 rounded-xl border text-center transition-all ${
                                isCurrent
                                  ? 'bg-[#0A192F] text-white border-[#0A192F] shadow-xs'
                                  : isDone
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold'
                                  : 'bg-slate-50 text-slate-400 border-slate-200'
                              }`}
                            >
                              <div className="text-[10px] font-bold uppercase tracking-wider">
                                Stage {sIdx + 1}
                              </div>
                              <div className="text-xs font-semibold leading-tight mt-0.5">
                                {st}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Counselor Feedback Note */}
                    {inquiry.counselorNotes && (
                      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-1">
                        <div className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
                          <Info className="w-4 h-4 text-blue-700" />
                          <span>UniSathi Counselor Assessment</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">
                          {inquiry.counselorNotes}
                        </p>
                      </div>
                    )}

                    {/* Document Status & Upload Missing Action */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Document Checklist Status
                        </h4>
                        {inquiry.missingDocumentsCount > 0 ? (
                          <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                            {inquiry.missingDocumentsCount} required document(s) pending
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                            All required documents submitted
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {inquiry.documents.map(d => {
                          const isUp = d.status === 'Uploaded' || d.status === 'Verified';

                          return (
                            <div
                              key={d.id}
                              className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="truncate">
                                <div className="font-bold text-slate-800 truncate">{d.name}</div>
                                <div className="text-[10px] text-slate-500">
                                  {isUp ? `${d.fileName} (${d.status})` : 'Not uploaded yet'}
                                </div>
                              </div>

                              {!isUp && (
                                <button
                                  type="button"
                                  onClick={() => uploadDocumentToInquiry(inquiry.id, d.id, { fileName: `${d.name.split(' ')[0]}_upload.pdf`, fileSize: '1.2 MB' })}
                                  className="px-2.5 py-1 rounded bg-[#0A192F] text-white font-bold text-[11px] shrink-0"
                                >
                                  Upload
                                </button>
                              )}
                              {isUp && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
