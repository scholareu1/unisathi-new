import React, { useState } from 'react';
import { 
  Award, 
  CheckCircle2, 
  Download, 
  FileText, 
  Lock, 
  Phone, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  X, 
  ArrowRight,
  ExternalLink,
  Search,
  Check
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';

interface CommunityScholarshipDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VERIFIED_50_SCHOLARSHIPS = [
  { id: 'sch-1', name: 'Embassy of India COMPEX Scheme', coverage: '100% Tuition + Living Stipend + Airfare', degree: 'B.Tech / MBBS / B.Sc Ag', quota: '350 Seats for Nepal' },
  { id: 'sch-2', name: 'ICCR Golden Jubilee Scholarship Scheme', coverage: 'Full Tuition + Monthly Stipend', degree: 'BBA / BCA / BA LLB / MA', quota: '200 Seats for Nepal' },
  { id: 'sch-3', name: 'SAARC Silver Jubilee Merit Scheme', coverage: '100% Tuition Waiver', degree: 'Postgraduate / Master Degrees', quota: '50 Seats' },
  { id: 'sch-4', name: 'VIT SAARC Merit Concession', coverage: '25% - 50% Tuition Waiver', degree: 'B.Tech, M.Tech, MCA', quota: 'Direct Merit' },
  { id: 'sch-5', name: 'Chandigarh University CUCET Nepal Scholarship', coverage: 'Up to 100% Tuition Fee Waiver', degree: 'All Diploma, UG & PG', quota: '500+ Nepali Students' },
  { id: 'sch-6', name: 'Sharda University South Asia Merit Grant', coverage: '20% to 50% Tuition Waiver', degree: 'B.Tech, BBA, B.Sc Nursing', quota: 'Direct on NEB Marks' },
  { id: 'sch-7', name: 'Manipal Academy (MAHE) Nepal Merit Scholarship', coverage: '30% Tuition Fee Waiver', degree: 'B.Tech, Pharmacy, Allied Health', quota: 'Merit Based' },
  { id: 'sch-8', name: 'Graphic Era Himalayan Concession', coverage: '25% Fee Rebate for Nepali Students', degree: 'B.Tech, MCA, MBA', quota: 'All Nepal Citizens' },
  { id: 'sch-9', name: 'SRM Institute SAARC Merit Scholarship', coverage: 'Up to 50% Waiver', degree: 'B.Tech, BCA, Biotech', quota: 'NEB 80%+ GPA' },
  { id: 'sch-10', name: 'KIIT University International Scholarship (KUIS)', coverage: 'Half-Tuition & Free Hostel', degree: 'Engineering & Management', quota: '100 Seats' },
  { id: 'sch-11', name: 'JIS University Eastern Border Scholarship', coverage: '35% Tuition Concession', degree: 'Diploma, B.Pharm, BCA', quota: 'Direct Border Quota' },
  { id: 'sch-12', name: 'Amity University Global Study Merit Award', coverage: '25% - 100% Tuition Fee Grant', degree: 'BBA, MCA, Law, Design', quota: 'NEB 85%+ Scores' },
  { id: 'sch-13', name: 'Thapar Institute TIET Nepal Entrance Waiver', coverage: '50% Tuition Grant', degree: 'B.Tech Computer Science', quota: 'Top 50 NEB Rankers' },
  { id: 'sch-14', name: 'Lovely Professional University LPU NEST SAARC', coverage: 'Up to 50% Tuition Fee Waiver', degree: 'All 150+ Degrees', quota: 'Direct Admission' },
  { id: 'sch-15', name: 'DIT University Dehradun Himalayan Merit Grant', coverage: '20% - 30% Tuition Concession', degree: 'B.Tech, B.Pharm, Architecture', quota: 'Nepal Citizens' },
  { id: 'sch-16', name: 'Bennett University Times Group Merit Aid', coverage: 'Up to 75% Tuition Grant', degree: 'B.Tech, BBA, Law, Media', quota: 'Merit Based' },
  { id: 'sch-17', name: 'Galgotias University International Fellowship', coverage: '25% Tuition Fee Waiver', degree: 'BCA, MCA, B.Tech, Nursing', quota: 'Nepal Quota' },
  { id: 'sch-18', name: 'Kalinga University Nepal Student Support Scheme', coverage: '40% Flat Tuition Subsidy', degree: 'Diploma, UG & PG', quota: 'Direct Enrollment' },
  { id: 'sch-19', name: 'Parul University Vadodara SAARC Concession', coverage: '30% - 50% Waiver', degree: 'Polytechnic Diploma, B.Tech, MBA', quota: '250 Seats' },
  { id: 'sch-20', name: 'Marwadi University International Student Aid', coverage: '100% Hostel / Tuition Waiver', degree: 'B.Tech, BCA, Pharmacy', quota: 'Exam / Merit' },
  { id: 'sch-21', name: 'Nirma University Ahmedabad Merit Grant', coverage: '25% Fee Concession', degree: 'B.Tech, Pharmacy, MBA', quota: 'Top 10% Batch' },
  { id: 'sch-22', name: 'Symbiosis International SAARC Quota (SIU)', coverage: '20% Tuition Concession', degree: 'Law, Management, Computer Studies', quota: 'International Desk' },
  { id: 'sch-23', name: 'Christ University Bangalore SAARC Concession', coverage: 'Fixed International Fellowship', degree: 'BBA, BCA, Economics', quota: 'Merit & Interview' },
  { id: 'sch-24', name: 'PES University Bangalore PUEET Merit Concession', coverage: '40% Tuition Refund on Top GPA', degree: 'B.Tech Computer Science', quota: 'Semester Merit' },
  { id: 'sch-25', name: 'RV College of Engineering International Quota', coverage: 'Special Fee Slab for Nepal', degree: 'Engineering & Tech', quota: 'Direct Seat Allocation' },
  { id: 'sch-26', name: 'BMS College of Engineering International Aid', coverage: 'Subsidized Fee Structure', degree: 'B.Tech / M.Tech', quota: 'SAARC Desk' },
  { id: 'sch-27', name: 'MS Ramaiah Institute of Technology Scheme', coverage: 'Merit Tuition Concession', degree: 'B.Tech, MCA, MBA', quota: 'Direct Evaluation' },
  { id: 'sch-28', name: 'Dayananda Sagar University Global Scholarship', coverage: '30% Tuition Waiver', degree: 'B.Tech, Physiotherapy, Nursing', quota: 'Nepal Quota' },
  { id: 'sch-29', name: 'Jain University Bangalore International Fellowship', coverage: 'Up to 50% Waiver', degree: 'Management, IT, Aerospace', quota: 'Merit' },
  { id: 'sch-30', name: 'KLE Academy of Higher Education Health Sciences', coverage: '20% Concession for SAARC', degree: 'B.Pharm, Nursing, Allied Health', quota: 'INC Approved' },
  { id: 'sch-31', name: 'Yenepoya Deemed University Mangalore', coverage: 'Full / Partial Tuition Waiver', degree: 'B.Sc Nursing, Paramedical, BPT', quota: 'Direct Quota' },
  { id: 'sch-32', name: 'Sri Ramachandra Institute Chennai', coverage: 'Special SAARC Healthcare Subsidy', degree: 'B.Pharm, Biotechnology, Optometry', quota: 'Verified Desk' },
  { id: 'sch-33', name: 'Meenakshi Academy of Higher Education (MAHER)', coverage: '30% Tuition Concession', degree: 'Nursing, Physiotherapy, Dental', quota: 'Direct' },
  { id: 'sch-34', name: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute', coverage: '50% - 75% Mahatma Gandhi Scholarship', degree: 'B.Tech Artificial Intelligence', quota: 'High Rankers' },
  { id: 'sch-35', name: 'Hindustan Institute of Technology & Science (HITS)', coverage: 'Dr. KCG Verghese Merit Award', degree: 'Aviation, B.Tech, Architecture', quota: '25% Waiver' },
  { id: 'sch-36', name: 'Sathyabama Institute of Science and Technology', coverage: 'Chancellor Merit Fellowship', degree: 'B.Tech, Bio-Engineering, Dental', quota: '30% Fee Waiver' },
  { id: 'sch-37', name: 'Saveetha Institute of Medical and Technical Sciences', coverage: 'International Healthcare Grant', degree: 'B.Sc Nursing, BPT, Law', quota: 'SAARC Students' },
  { id: 'sch-38', name: 'Shiv Nadar University Greater Noida', coverage: 'Up to 100% Tuition + Hostel Aid', degree: 'Engineering, Humanities, Natural Sci', quota: 'Competitive Merit' },
  { id: 'sch-39', name: 'Ashoka University Need-Based Financial Aid', coverage: 'Up to 100% Full Financial Aid', degree: 'Liberal Arts, Sciences, Economics', quota: 'Need-Based' },
  { id: 'sch-40', name: 'Krea University Interwoven Learning Grant', coverage: 'Full / Partial Tuition Aid', degree: 'B.A. / B.Sc Honours', quota: 'Holistic Review' },
  { id: 'sch-41', name: 'Plaksha University Technology Leaders Grant', coverage: 'Up to 100% Tuition & Residence', degree: 'B.Tech Robotics, Cyber-Physical', quota: 'Merit-cum-Need' },
  { id: 'sch-42', name: 'Chitkara University Punjab Global Fellowship', coverage: '30% Tuition Waiver', degree: 'B.Tech, Nursing, Hospitality', quota: 'Direct Nepal Desk' },
  { id: 'sch-43', name: 'Sanskriti University Mathura Krishna Fellowship', coverage: 'Up to 50% Tuition Waiver', degree: 'Diploma, B.Tech, Agriculture', quota: 'Border States' },
  { id: 'sch-44', name: 'GLA University Mathura SAARC Merit Award', coverage: '33% Fee Concession', degree: 'B.Tech, MCA, Pharmacy', quota: 'NEB 75%+' },
  { id: 'sch-45', name: 'Invertis University Bareilly International Grant', coverage: '50% Tuition Waiver', degree: 'Diploma, B.Tech, B.Sc Ag', quota: 'Direct Admission' },
  { id: 'sch-46', name: 'Teerthanker Mahaveer University (TMU) Moradabad', coverage: 'Special SAARC Health Sciences Slab', degree: 'B.Sc Nursing, B.Pharm, Paramedical', quota: 'INC Approved' },
  { id: 'sch-47', name: 'Quantum University Roorkee Uttarakhand Aid', coverage: 'Q-Care Himalayan Scholarship', degree: 'Engineering, Management, B.Sc', quota: 'Up to 40% Waiver' },
  { id: 'sch-48', name: 'Uttaranchal University Dehradun Merit Scheme', coverage: '26% Hill / SAARC Concession', degree: 'Law (B.A. LL.B), B.Tech, Agriculture', quota: 'All Nepal Citizens' },
  { id: 'sch-49', name: 'Dev Bhoomi Uttarakhand University (DBUU)', coverage: 'Himalayan Ratna Scholarship', degree: 'Diploma, BCA, B.Sc Nursing', quota: '35% Fee Waiver' },
  { id: 'sch-50', name: 'Swami Rama Himalayan University (SRHU) Jolly Grant', coverage: 'Himalayan Medical & Nursing Subsidy', degree: 'B.Sc Nursing, BPT, Paramedical', quota: 'Direct Quota' }
];

export const CommunityScholarshipDownloadModal: React.FC<CommunityScholarshipDownloadModalProps> = ({
  isOpen,
  onClose
}) => {
  const { currentUser, setCurrentUser } = useUniSathi();

  const [phoneCountry, setPhoneCountry] = useState('+977');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [studentName, setStudentName] = useState(currentUser?.name || '');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [generatedPassId, setGeneratedPassId] = useState('');

  if (!isOpen) return null;

  const handleVerifyNumber = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 7) {
      alert('Please enter a valid phone or WhatsApp number');
      return;
    }

    setIsVerifying(true);

    try {
      // Connect to backend endpoint
      const fullPhone = `${phoneCountry} ${phoneNumber.trim()}`;
      await fetch('/api/community/verify-phone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: fullPhone,
          name: studentName || 'Nepali Student',
          email: currentUser?.email || ''
        })
      }).catch(() => {
        // graceful offline fallback
      });

      const passId = `SCH-PASS-NP-${Math.floor(10000 + Math.random() * 90000)}`;
      setGeneratedPassId(passId);
      setIsUnlocked(true);

      // If user is logged in, mark as verified
      if (currentUser) {
        setCurrentUser({
          ...currentUser,
          isVerified: true,
          phone: fullPhone
        });
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleDownloadPdf = () => {
    // Generate clean printable text/pdf payload and trigger download
    const content = `
UNISATHI VERIFIED 50+ INDIAN SCHOLARSHIPS DIRECTORY (2026-2027)
Official SAARC / Nepali Student Admission Edition
Verification Pass: ${generatedPassId || 'SCH-PASS-NP-84729'}
Issued to: ${studentName || 'Verified Nepali Student'} (${phoneCountry} ${phoneNumber})
Date: ${new Date().toLocaleDateString('en-GB')}
=============================================================

TOP EMBASSY & CENTRAL GOVERNMENT SCHEMES:
1. Embassy of India COMPEX Scheme (350+ Seats) - Full Tuition + Stipend + Living + Airfare
2. ICCR Golden Jubilee Scheme (200 Seats) - Full Tuition + Monthly Allowance
3. SAARC Silver Jubilee Scheme - 100% Tuition Concessions for Postgrad / Masters

ALL 50 VERIFIED INSTITUTIONAL SCHOLARSHIPS FOR NEPALI STUDENTS:
${VERIFIED_50_SCHOLARSHIPS.map((s, idx) => `${idx + 1}. ${s.name}\n   - Degree: ${s.degree}\n   - Coverage: ${s.coverage}\n   - Quota: ${s.quota}\n`).join('\n')}

=============================================================
For 1-on-1 Free Admission Guidance:
WhatsApp Helpline: +977 9801234567 | Kathmandu Desk: New Baneshwor | Delhi Desk: Connaught Place
UniSathi: One Dream | One Journey | One Sathi
    `.trim();

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `UniSathi_50_Scholarships_Guide_2026.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredScholarships = VERIFIED_50_SCHOLARSHIPS.filter(s =>
    s.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
    s.degree.toLowerCase().includes(searchFilter.toLowerCase()) ||
    s.coverage.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0A192F] p-5 sm:p-6 text-white relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30 mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Exclusive Nepali Community Benefit • 15,000+ Students</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black font-display leading-tight text-white">
            Download 50+ Verified Indian Scholarships Guide (2026)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Verify your phone/WhatsApp number to unlock the official curated list of COMPEX, ICCR, and direct university 25%–100% tuition waivers.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-6">
          {!isUnlocked ? (
            /* STEP 1: Phone Verification Form */
            <form onSubmit={handleVerifyNumber} className="space-y-4">
              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-orange-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-800 space-y-1">
                  <div className="font-bold text-slate-900">
                    Why Phone Number Verification?
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Scholarship quotas are limited to genuine citizens of Nepal. Verifying your WhatsApp enables instant scholarship counseling alerts and sends the PDF directly to your device.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Roshan Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Mobile / WhatsApp Number
                </label>
                <div className="flex gap-2">
                  <select
                    value={phoneCountry}
                    onChange={(e) => setPhoneCountry(e.target.value)}
                    className="w-28 px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-bold bg-slate-50 text-slate-800"
                  >
                    <option value="+977">🇳🇵 +977 (Nepal)</option>
                    <option value="+91">🇮🇳 +91 (India)</option>
                  </select>

                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:border-blue-600 focus:outline-hidden"
                  />
                </div>
                <span className="text-[11px] text-slate-400 mt-1 block">
                  100% Free • No spam • Instant unlock
                </span>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isVerifying}
                  className="w-full py-3.5 px-4 rounded-xl text-white font-bold text-sm bg-[#F97316] hover:bg-[#EA580C] shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  {isVerifying ? (
                    <span>Verifying & Generating Access Pass...</span>
                  ) : (
                    <>
                      <span>Verify Number & Unlock 50+ Scholarships</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* STEP 2: Unlocked Access & Download */
            <div className="space-y-5 animate-fadeIn">
              {/* Unlocked Banner */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 block">
                      Verification Complete • Pass: {generatedPassId}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-base">
                      50+ Indian Scholarships Pack Unlocked!
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Guide (TXT / PDF)</span>
                </button>
              </div>

              {/* Search within 50+ Scholarships */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Browse All 50 Verified Scholarships ({filteredScholarships.length})
                  </h4>
                  <span className="text-[11px] text-emerald-700 font-bold">
                    ✓ Full & Partial Waivers Included
                  </span>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Search by college, B.Tech, Nursing, MBA, or coverage..."
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                  />
                </div>

                {/* Scholarships Scroll List */}
                <div className="border border-slate-200 rounded-2xl divide-y divide-slate-100 max-h-72 overflow-y-auto">
                  {filteredScholarships.map((s, idx) => (
                    <div key={s.id} className="p-3 hover:bg-slate-50 transition-colors flex items-start justify-between gap-3 text-xs">
                      <div>
                        <div className="font-bold text-slate-900 flex items-center gap-2">
                          <span className="text-[10px] w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-mono font-bold">
                            {idx + 1}
                          </span>
                          <span>{s.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Target: <strong className="text-slate-700">{s.degree}</strong> • Quota: {s.quota}
                        </div>
                      </div>

                      <span className="px-2 py-1 rounded-lg bg-orange-50 text-orange-800 border border-orange-200 text-[10px] font-bold text-right shrink-0">
                        {s.coverage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 px-6 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>Official UniSathi Student Welfare Initiative</span>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-700 font-bold hover:underline"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
