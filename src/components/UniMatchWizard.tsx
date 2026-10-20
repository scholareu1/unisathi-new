import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  UserCheck, 
  Lock, 
  RefreshCw, 
  Save, 
  MapPin, 
  GraduationCap, 
  DollarSign, 
  Home, 
  BookOpen, 
  Info,
  Sliders,
  Award,
  Globe
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { UniMatchProfile, UniMatchResult, University } from '../types/index.ts';
import { calculateMatchScore, formatCurrency } from '../utils/matching.ts';
import { AuthModal } from './AuthModal.tsx';

export const UniMatchWizard: React.FC = () => {
  const { 
    universities, 
    currency, 
    currentUser, 
    saveUniMatchProfile, 
    setSelectedUniForModal,
    startAdmissionInquiry 
  } = useUniSathi();

  // Wizard state: 1: Academics & Program, 2: Budget & Location, 3: Preferences & Career, 4: Results
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Form profile state
  const [profile, setProfile] = useState<UniMatchProfile>(() => {
    if (currentUser?.savedMatchProfile) {
      return currentUser.savedMatchProfile;
    }
    return {
      studentName: currentUser?.name || 'Nepali Student',
      nationality: 'Nepali',
      currentQualification: 'NEB +2 Science',
      percentage: 75,
      preferredDegree: 'B.Tech',
      preferredStream: 'Engineering & Tech',
      preferredStates: ['Anywhere in India'],
      annualTuitionBudgetINR: 200000,
      hostelPreference: 'Non-AC',
      englishTestStatus: 'None / Not Appeared',
      scholarshipNeed: 'High Priority',
      careerInterests: ['Software Engineering', 'Artificial Intelligence']
    };
  });

  const [simulatedGoogleAuth, setSimulatedGoogleAuth] = useState<boolean>(!!currentUser);
  const [results, setResults] = useState<UniMatchResult[]>([]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Regional educational hubs popular with students from Nepal
  const indianStateHubs = [
    { id: 'Punjab', label: 'Punjab', subtitle: 'Near Nepal border (CU, LPU)' },
    { id: 'Uttar Pradesh', label: 'Uttar Pradesh', subtitle: 'Close to Nepal (Sharda, Greater Noida)' },
    { id: 'Uttarakhand', label: 'Uttarakhand', subtitle: 'Dehradun (Large Nepali student network)' },
    { id: 'Delhi NCR', label: 'Delhi NCR', subtitle: 'National Capital Region' },
    { id: 'Karnataka', label: 'Karnataka', subtitle: 'Bangalore & Manipal (IT / Medical)' },
    { id: 'Tamil Nadu', label: 'Tamil Nadu', subtitle: 'Chennai & Vellore (VIT, SRM)' },
    { id: 'Maharashtra', label: 'Maharashtra', subtitle: 'Pune & Mumbai (Symbiosis, IT Hub)' },
    { id: 'West Bengal', label: 'West Bengal', subtitle: 'Direct border connect (Kolkata, Siliguri)' },
    { id: 'Telangana', label: 'Telangana / Andhra', subtitle: 'Hyderabad (Pharma & Tech hub)' },
    { id: 'Rajasthan', label: 'Rajasthan', subtitle: 'Jaipur educational institutions' },
    { id: 'Gujarat', label: 'Gujarat', subtitle: 'Ahmedabad & Vadodara industrial hubs' }
  ];

  const isAllIndia = !profile.preferredStates || 
                     profile.preferredStates.length === 0 || 
                     profile.preferredStates.includes('Anywhere in India') || 
                     profile.preferredStates.includes('Any State in India');

  const handleSelectAllIndia = () => {
    setProfile(prev => ({
      ...prev,
      preferredStates: ['Anywhere in India']
    }));
  };

  const handleStateToggle = (stateName: string) => {
    setProfile(prev => {
      // If currently set to 'Anywhere in India', clear it and select this specific state
      let current = prev.preferredStates.filter(s => s !== 'Anywhere in India' && s !== 'Any State in India');
      if (current.includes(stateName)) {
        current = current.filter(s => s !== stateName);
      } else {
        current = [...current, stateName];
      }
      // If no state left, default back to Anywhere in India
      if (current.length === 0) {
        return { ...prev, preferredStates: ['Anywhere in India'] };
      }
      return { ...prev, preferredStates: current };
    });
  };

  const handleCareerToggle = (career: string) => {
    setProfile(prev => {
      const exists = prev.careerInterests.includes(career);
      if (exists) {
        return { ...prev, careerInterests: prev.careerInterests.filter(c => c !== career) };
      } else {
        return { ...prev, careerInterests: [...prev.careerInterests, career] };
      }
    });
  };

  const executeCalculation = () => {
    // Score all universities against student profile
    const computedResults = universities.map(uni => calculateMatchScore(profile, uni));
    // Sort descending by match score
    computedResults.sort((a, b) => b.matchScore - a.matchScore);
    setResults(computedResults);
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCalculateMatch = () => {
    if (!currentUser?.isVerified) {
      setAuthModalOpen(true);
      return;
    }
    executeCalculation();
  };

  const handleSaveResults = () => {
    saveUniMatchProfile(profile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-fadeIn">
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800">
          <Sparkles className="w-3.5 h-3.5 text-orange-600" />
          <span>UniSathi Signature Smart Matcher</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0A192F] font-display">
          UniMatch Recommendation Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Input your academic marks, budget in INR/NPR, and preferred degree. Our algorithm analyzes verified admission benchmarks and SAARC scholarships to find your ideal Indian universities.
        </p>
      </div>

      {/* Stepper Progress Bar */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {[
            { step: 1, title: 'Academics & Stream' },
            { step: 2, title: 'Budget & Location' },
            { step: 3, title: 'Preferences & Goals' },
            { step: 4, title: 'Ranked Matches' }
          ].map((item, idx) => {
            const isCompleted = currentStep > item.step;
            const isCurrent = currentStep === item.step;
            return (
              <React.Fragment key={item.step}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                        ? 'bg-[#0A192F] text-white ring-4 ring-blue-100'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : item.step}
                  </div>
                  <span className={`text-[10px] sm:text-[11px] font-semibold mt-1.5 hidden sm:block ${
                    isCurrent ? 'text-[#0A192F]' : 'text-slate-400'
                  }`}>
                    {item.title}
                  </span>
                </div>
                {idx < 3 && (
                  <div className={`flex-1 h-0.5 mx-2 sm:mx-4 ${
                    currentStep > idx + 1 ? 'bg-emerald-600' : 'bg-slate-200'
                  }`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Form Wizard Body */}
      {currentStep !== 4 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-8 space-y-6">
          
          {/* STEP 1: Academics & Degree */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                  <span>Step 1: Your Academic Background</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  We calculate admission cutoffs based on National Examinations Board (NEB), SEE, Diploma, or Bachelor scores.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Nationality */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Nationality
                  </label>
                  <input
                    type="text"
                    disabled
                    value={profile.nationality}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold cursor-not-allowed"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Tailored specifically for Nepali passport / citizenship holders
                  </span>
                </div>

                {/* Qualification - Expanded with Diploma and Masters */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Current Highest Qualification
                  </label>
                  <select
                    value={profile.currentQualification}
                    onChange={(e) => {
                      const val = e.target.value;
                      setProfile(prev => {
                        let deg = prev.preferredDegree;
                        if (val.includes('SEE / 10th')) {
                          deg = 'Diploma in Engineering';
                        } else if (val.includes('Diploma')) {
                          deg = 'B.Tech (Lateral Entry)';
                        } else if (val.includes('Bachelor Degree')) {
                          deg = 'MBA';
                        } else if (val.includes('Science')) {
                          deg = 'B.Tech';
                        } else if (val.includes('Management')) {
                          deg = 'BBA';
                        }
                        return { ...prev, currentQualification: val, preferredDegree: deg };
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                  >
                    <option value="SEE / 10th Passed">SEE / 10th Passed (Eligible for 3-Year Diploma / Polytechnic)</option>
                    <option value="NEB +2 Science">NEB +2 Science (Physics, Chem, Math / Bio)</option>
                    <option value="NEB +2 Management">NEB +2 Management (Commerce / Accountancy)</option>
                    <option value="NEB +2 Humanities">NEB +2 Humanities / Law / Social Science</option>
                    <option value="CBSE 12th">CBSE / ISC Class 12 (India / Nepal)</option>
                    <option value="A-Levels">Cambridge GCE A-Levels</option>
                    <option value="Diploma / Polytechnic Holder">Diploma / Polytechnic Holder (Eligible for Lateral Entry B.Tech)</option>
                    <option value="Bachelor Degree (Completed)">Bachelor Degree Completed (Applying for Masters / Post-Grad)</option>
                    <option value="Master Degree (Completed)">Master Degree Completed (Applying for Ph.D / Advanced Studies)</option>
                  </select>
                </div>

                {/* Percentage / GPA */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Aggregate Percentage or GPA
                    </label>
                    <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                      {profile.percentage}% / GPA {(profile.percentage / 25).toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="45"
                    max="98"
                    step="0.5"
                    value={profile.percentage}
                    onChange={(e) => setProfile({ ...profile, percentage: parseFloat(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>45% (Minimum pass)</span>
                    <span>60% (1st Division)</span>
                    <span>75%+ (Distinction)</span>
                    <span>95%+</span>
                  </div>
                </div>

                {/* Preferred Degree - Grouped by Diploma, Bachelor, and Master */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Target Degree / Program
                  </label>
                  <select
                    value={profile.preferredDegree}
                    onChange={(e) => setProfile({ ...profile, preferredDegree: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                  >
                    <optgroup label="Diploma & Polytechnic Programs (After 10th / SEE)">
                      <option value="Diploma in Engineering">Diploma in Engineering / Polytechnic (3 Years)</option>
                      <option value="Diploma in Pharmacy">Diploma in Pharmacy (D.Pharm - 2 Years)</option>
                    </optgroup>

                    <optgroup label="Undergraduate / Bachelor Degrees (After +2 / 12th)">
                      <option value="B.Tech">B.Tech / B.E (Engineering & Tech - 4 Years)</option>
                      <option value="B.Tech (Lateral Entry)">B.Tech (Lateral Entry - Direct 2nd Year for Diploma)</option>
                      <option value="BBA">BBA (Bachelor of Business Administration - 3 Years)</option>
                      <option value="BCA">BCA (Bachelor of Computer Applications - 3 Years)</option>
                      <option value="BSc Nursing">B.Sc Nursing (INC Approved - 4 Years)</option>
                      <option value="B.Pharm">B.Pharm (Bachelor of Pharmacy - 4 Years)</option>
                      <option value="BA LLB">B.A. LL.B. (5-Year Integrated Law)</option>
                      <option value="B.Sc Applied Sciences">B.Sc (Biotech / Microbiology / Agriculture)</option>
                      <option value="BHM">BHM (Bachelor of Hotel Management)</option>
                    </optgroup>

                    <optgroup label="Postgraduate / Master Degrees (After Bachelor Degree)">
                      <option value="MBA">MBA (Master of Business Administration - 2 Years)</option>
                      <option value="MCA">MCA (Master of Computer Applications - 2 Years)</option>
                      <option value="M.Tech">M.Tech / M.E (Master of Technology - 2 Years)</option>
                      <option value="M.Sc">M.Sc (Biotechnology / Data Science / IT)</option>
                      <option value="LL.M.">LL.M. (Master of Laws - 1 or 2 Years)</option>
                      <option value="M.Pharm">M.Pharm (Master of Pharmacy)</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] flex items-center gap-2 transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  <span>Continue to Budget & Location</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Budget & States */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-600" />
                  <span>Step 2: Annual Budget & Preferred Regions</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Set your maximum tuition budget per year and choose the Indian states or select admission anywhere across India.
                </p>
              </div>

              <div className="space-y-6">
                {/* Annual Budget Slider */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                        Maximum Annual Tuition Budget
                      </label>
                      <span className="text-xs text-slate-500">
                        Excludes hostel & personal living expenses
                      </span>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xl font-extrabold text-[#0A192F] font-display">
                        {formatCurrency(profile.annualTuitionBudgetINR, currency)}
                        <span className="text-xs text-slate-500 font-normal ml-1">/year</span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {currency === 'INR' 
                          ? `≈ ${formatCurrency(profile.annualTuitionBudgetINR, 'NPR')} in Nepalese Rupees`
                          : `≈ ${formatCurrency(profile.annualTuitionBudgetINR, 'INR')} in Indian Rupees`}
                      </span>
                    </div>
                  </div>

                  <input
                    type="range"
                    min="60000"
                    max="450000"
                    step="10000"
                    value={profile.annualTuitionBudgetINR}
                    onChange={(e) => setProfile({ ...profile, annualTuitionBudgetINR: parseInt(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                  />

                  <div className="flex justify-between text-[11px] text-slate-500 font-medium pt-1">
                    <span>{currency === 'INR' ? '60k' : '96k'} (Affordable)</span>
                    <span>{currency === 'INR' ? '2.0 Lakh' : '3.2 Lakh'}</span>
                    <span>{currency === 'INR' ? '3.5 Lakh' : '5.6 Lakh'}</span>
                    <span>{currency === 'INR' ? '4.5L+' : '7.2L+'} (Tier-1)</span>
                  </div>
                </div>

                {/* Preferred Study Hubs in India with "Anywhere in India" */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Preferred Study Hubs in India
                      </label>
                      <p className="text-xs text-slate-500">
                        Select one or more regional hubs, or choose admission anywhere in India.
                      </p>
                    </div>
                  </div>

                  {/* Primary "Anywhere in India" Toggle */}
                  <div className="mb-3">
                    <button
                      type="button"
                      onClick={handleSelectAllIndia}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isAllIndia
                          ? 'bg-blue-50/80 border-blue-600 shadow-xs ring-2 ring-blue-500/20'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                          isAllIndia ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          🇮🇳
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                            <span>Admission Anywhere in India (Open to All States)</span>
                            {isAllIndia && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                                Active
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Matches accredited universities nationwide without state restrictions
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 ml-2">
                        {isAllIndia ? (
                          <CheckCircle2 className="w-5 h-5 text-blue-600" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-slate-300" />
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Regional State Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {indianStateHubs.map(hub => {
                      const isChecked = !isAllIndia && profile.preferredStates.includes(hub.id);
                      return (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => handleStateToggle(hub.id)}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-blue-50 border-blue-600 text-[#0A192F] shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <div className="font-bold text-xs">{hub.label}</div>
                            <div className="text-[10px] text-slate-500 mt-0.5">{hub.subtitle}</div>
                          </div>
                          {isChecked && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 ml-1.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] flex items-center gap-2 transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  <span>Continue to Preferences</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Accommodation, Scholarships & Auth */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-orange-500" />
                  <span>Step 3: Campus Preferences & Goals</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Fine-tune hostel choices, scholarship priority, and unlock transparent university matches.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Hostel Preference */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Hostel Room Preference
                  </label>
                  <select
                    value={profile.hostelPreference}
                    onChange={(e) => setProfile({ ...profile, hostelPreference: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm focus:border-blue-600"
                  >
                    <option value="Non-AC">Non-AC Room (Budget Friendly)</option>
                    <option value="AC">AC Room (Comfort)</option>
                    <option value="Day Scholar">Day Scholar / Staying with Relatives</option>
                    <option value="Any">Flexible / Any</option>
                  </select>
                </div>

                {/* Scholarship Priority */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Scholarship Priority
                  </label>
                  <select
                    value={profile.scholarshipNeed}
                    onChange={(e) => setProfile({ ...profile, scholarshipNeed: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs sm:text-sm focus:border-blue-600"
                  >
                    <option value="High Priority">High Priority (Essential to offset fees)</option>
                    <option value="Moderate / Nice to have">Moderate (Nice to have partial waiver)</option>
                    <option value="Not Needed / Self-Financed">Self-Financed / Not a decisive factor</option>
                  </select>
                </div>
              </div>

              {/* Career Interests */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Primary Career Aspirations
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Software Engineering',
                    'Artificial Intelligence',
                    'Data Science',
                    'Polytechnic & Manufacturing',
                    'Corporate Finance',
                    'International Business',
                    'Clinical Healthcare & Nursing',
                    'Pharmaceutical Research',
                    'Corporate Law & Judiciary'
                  ].map(career => {
                    const isSelected = profile.careerInterests.includes(career);
                    return (
                      <button
                        key={career}
                        type="button"
                        onClick={() => handleCareerToggle(career)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {career}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Security & Verification Banner */}
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-xs text-blue-900 space-y-1">
                  <span className="font-bold block">100% Free & Transparent Algorithm</span>
                  <p className="text-blue-800/80 leading-relaxed">
                    UniSathi does not take commission to rank sponsored universities higher. Your match percentage is calculated purely against officially published cutoffs, fees, and scholarship criteria.
                  </p>
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleCalculateMatch}
                  className="px-7 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#F97316] hover:bg-[#EA580C] flex items-center gap-2 transition-all shadow-md shadow-orange-500/25 cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Ranked UniMatches</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* STEP 4: Results Display */
        <div className="space-y-6 animate-fadeIn">
          {/* Results Summary Header */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full mb-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Found {results.length} Eligible Universities</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0A192F] font-display">
                Your Tailored University Recommendations
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Based on {profile.percentage}% in {profile.currentQualification} • Target: {profile.preferredDegree} • Budget: {formatCurrency(profile.annualTuitionBudgetINR, currency)}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refine Search</span>
              </button>

              <button
                type="button"
                onClick={handleSaveResults}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  savedSuccess
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0A192F] text-white hover:bg-[#1E3A8A]'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savedSuccess ? 'Saved to Profile!' : 'Save Match'}</span>
              </button>
            </div>
          </div>

          {/* Results List */}
          <div className="space-y-4">
            {results.map((result, rank) => {
              const uni = result.university;
              const isTopPick = rank === 0;

              return (
                <div
                  key={uni.id}
                  className={`bg-white rounded-2xl border transition-all duration-300 p-5 sm:p-6 space-y-4 shadow-xs hover:shadow-md ${
                    isTopPick ? 'border-orange-300 ring-2 ring-orange-400/20' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    {/* Uni Logo & Basic Info */}
                    <div className="flex items-start gap-4">
                      <img
                        src={uni.logoUrl}
                        alt=""
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-200 p-1 bg-white shrink-0 shadow-xs"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          {isTopPick && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F97316] text-white shadow-xs">
                              #1 Best Fit
                            </span>
                          )}
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                            NAAC {uni.naacGrade}
                          </span>
                          {uni.nirfRanking && (
                            <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                              NIRF #{uni.nirfRanking}
                            </span>
                          )}
                        </div>
                        <h3 className="font-extrabold text-slate-900 text-lg hover:text-blue-700 transition-colors">
                          {uni.name}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-orange-500" />
                          <span>{uni.city}, {uni.state}</span>
                          <span>•</span>
                          <span>{uni.type}</span>
                        </div>
                      </div>
                    </div>

                    {/* Match Score Gauge */}
                    <div className="flex items-center gap-3 self-start sm:self-auto bg-slate-50 p-2.5 rounded-2xl border border-slate-200/80">
                      <div className="text-right">
                        <div className="text-2xl font-black text-[#0A192F] font-display">
                          {result.matchScore}%
                        </div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                          Match Score
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-full border-4 border-emerald-500 flex items-center justify-center font-bold text-xs text-emerald-800 bg-emerald-50">
                        {result.matchScore >= 80 ? 'High' : 'Good'}
                      </div>
                    </div>
                  </div>

                  {/* Why it matches breakdown */}
                  <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 space-y-1.5 text-xs text-slate-700">
                    <span className="font-bold text-blue-900 block text-[11px] uppercase tracking-wider">
                      Why This Matches Your Profile:
                    </span>
                    <ul className="space-y-1 list-disc list-inside text-slate-600">
                      {result.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing and Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] text-slate-500 block">
                        Annual Tuition for {profile.preferredDegree}:
                      </span>
                      <div className="font-bold text-slate-900 text-base">
                        {formatCurrency(
                          uni.courses.find(c => c.degree.toLowerCase().includes(profile.preferredDegree.toLowerCase()))?.annualTuitionINR ||
                          uni.courses[0].annualTuitionINR,
                          currency
                        )}
                        <span className="text-xs text-slate-500 font-normal ml-1">/year</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedUniForModal(uni)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                      >
                        Full Details
                      </button>

                      <button
                        type="button"
                        onClick={() => startAdmissionInquiry(uni)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#F97316] hover:bg-[#EA580C] shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>Direct Inquiry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Google Registration / Verification Gate for UniMatch */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        title="Google Verification for 10-Minute UniMatch"
        subtitle="Please register or sign in with Google to calculate your personalized university admission probability and SAARC scholarship quotas."
        onSuccess={executeCalculation}
      />
    </div>
  );
};
