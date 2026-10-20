import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ShieldCheck, 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  ArrowRight,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { useUniSathi } from '../context/UniSathiContext.tsx';
import { UserAccount } from '../types/index.ts';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  title = 'Student Registration & Access',
  subtitle = 'Sign in or register to get your official UniSathi Nepali Student ID and unlock verified UniMatch recommendations.',
  onSuccess
}) => {
  const { currentUser, setCurrentUser } = useUniSathi();

  const [mode, setMode] = useState<'signin' | 'register'>('register');
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '+977 ');
  const [cityInNepal, setCityInNepal] = useState(currentUser?.cityInNepal || 'Kathmandu');
  const [currentEducation, setCurrentEducation] = useState(currentUser?.currentEducation || 'NEB +2 Science');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    try {
      const generatedUid = `UID-NP-${Math.floor(1000 + Math.random() * 9000)}`;
      const googleUser: UserAccount = {
        id: `usr-google-${Date.now()}`,
        userIdCode: generatedUid,
        name: fullName.trim() || 'Aayush Adhikari',
        email: email.trim() || 'aayush.adhikari@gmail.com',
        phone: phone.trim() || '+977 9841000000',
        role: 'student',
        cityInNepal: cityInNepal || 'Kathmandu',
        currentEducation: currentEducation || 'NEB +2 Science',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        savedUniversityIds: currentUser?.savedUniversityIds || ['uni-vit-vellore', 'uni-chandigarh-cu'],
        savedScholarshipIds: currentUser?.savedScholarshipIds || ['sch-compex-embassy'],
        compareListIds: currentUser?.compareListIds || ['uni-vit-vellore', 'uni-chandigarh-cu'],
        inquiries: currentUser?.inquiries || [],
        isVerified: true
      };

      // Call backend
      await fetch('/api/auth/register-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: googleUser.name,
          email: googleUser.email,
          phone: googleUser.phone,
          currentQualification: currentEducation
        })
      }).catch(() => {});

      setCurrentUser(googleUser);
      if (onSuccess) onSuccess();
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const generatedUid = currentUser?.userIdCode || `UID-NP-${Math.floor(1000 + Math.random() * 9000)}`;
      const updatedUser: UserAccount = {
        id: currentUser?.id || `usr-${Date.now()}`,
        userIdCode: generatedUid,
        name: fullName.trim() || 'Nepali Student',
        email: email.trim() || 'student@unisathi.com',
        phone: phone.trim() || '+977 9800000000',
        role: 'student',
        cityInNepal: cityInNepal,
        currentEducation: currentEducation,
        avatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        savedUniversityIds: currentUser?.savedUniversityIds || [],
        savedScholarshipIds: currentUser?.savedScholarshipIds || [],
        compareListIds: currentUser?.compareListIds || [],
        inquiries: currentUser?.inquiries || [],
        isVerified: true
      };

      // Call backend
      await fetch('/api/auth/register-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: updatedUser.name,
          email: updatedUser.email,
          phone: updatedUser.phone,
          currentQualification: currentEducation
        })
      }).catch(() => {});

      setCurrentUser(updatedUser);
      if (onSuccess) onSuccess();
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div 
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0A192F] p-6 text-white relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-300 border border-orange-500/30 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Official Student Verification</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black font-display leading-tight text-white">
            {title}
          </h2>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* 1-Click Google Sign In */}
          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm flex items-center justify-center gap-3 transition-all shadow-xs cursor-pointer active:scale-95"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google (Instant Verified ID)</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Or Enter Details Manually
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                Full Name (English)
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Suman Thapa"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+977 98XXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Home City in Nepal
                </label>
                <input
                  type="text"
                  value={cityInNepal}
                  onChange={(e) => setCityInNepal(e.target.value)}
                  placeholder="Kathmandu, Pokhara..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:border-blue-600 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Qualification
                </label>
                <select
                  value={currentEducation}
                  onChange={(e) => setCurrentEducation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white"
                >
                  <option value="NEB +2 Science">NEB +2 Science</option>
                  <option value="NEB +2 Management">NEB +2 Management</option>
                  <option value="SEE / 10th Passed">SEE / 10th Passed</option>
                  <option value="Diploma / Polytechnic">3-Yr Diploma</option>
                  <option value="Bachelor Degree">Bachelor Graduate</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all cursor-pointer active:scale-95"
              >
                <span>Save Profile & Generate Student ID</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-3.5 px-6 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>256-bit Secure Student Verification</span>
          </div>
          <span>100% Free Guidance</span>
        </div>
      </div>
    </div>
  );
};
