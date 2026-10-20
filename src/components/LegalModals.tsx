import React from 'react';
import { X, ShieldCheck, FileText, Phone, Mail, MapPin, Building, Lock, CheckCircle2 } from 'lucide-react';

export type LegalModalType = 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'disclaimer' 
  | 'doc-policy' 
  | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div 
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-5 max-h-[88vh] overflow-y-auto animate-scaleUp text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-orange-100 text-orange-600">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-[#0A192F] font-display">
              {type === 'about' && 'About UniSathi'}
              {type === 'contact' && 'Contact UniSathi Desk'}
              {type === 'privacy' && 'Privacy & Data Protection Policy'}
              {type === 'terms' && 'Terms and Conditions of Use'}
              {type === 'disclaimer' && 'Platform Disclaimer & Regulatory Status'}
              {type === 'doc-policy' && 'Student Document Handling & Security Policy'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content based on type */}
        <div className="text-xs sm:text-sm text-slate-600 space-y-4 leading-relaxed">
          {type === 'about' && (
            <>
              <p>
                <strong>UniSathi</strong> (Tagline: <em>One Dream | One Journey | One Sathi</em>) is an independent education discovery and university matching platform designed specifically for students in Nepal seeking higher education in India.
              </p>
              <p>
                Every year, tens of thousands of Nepali high school graduates travel to Indian universities for degrees in Engineering (B.Tech), Medicine (MBBS), Management (BBA), Nursing, and Computer Applications. However, many students fall victim to opaque pricing, hidden agency commissions, inaccurate placement claims, and confusing currency exchanges.
              </p>
              <p>
                UniSathi was founded to solve this information barrier by presenting <strong>100% verified university data</strong>, transparent fee calculators in both Indian Rupees (INR) and Nepalese Rupees (NPR), official Embassy scholarship guides (COMPEX and ICCR), and direct connections to senior Nepali students already studying on campus.
              </p>
              <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-blue-900 font-semibold">
                Our Core Promise: Complete transparency, no inflated fees, and ethical counseling for every Nepali student.
              </div>
            </>
          )}

          {type === 'contact' && (
            <div className="space-y-4">
              <p>
                Reach our bilingual advisory team in Kathmandu and New Delhi for guidance on Indian university admissions, scholarship applications, or verified student inquiries.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-orange-600" />
                    <span>Kathmandu Advisory Desk (Nepal)</span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>Level 3, Heritage Plaza, Putalisadak</div>
                    <div>Kathmandu 44600, Bagmati, Nepal</div>
                    <div>Phone: +977 1 4412345 / +977 9801234567</div>
                    <div>Email: kathmandu@unisathi.com</div>
                    <div>Hours: Sunday – Friday (9:30 AM – 5:30 PM NPT)</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-blue-600" />
                    <span>New Delhi Liaison Desk (India)</span>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <div>Barakhamba Road, Connaught Place</div>
                    <div>New Delhi 110001, India</div>
                    <div>Phone: +91 11 23345678 / +91 9876543210</div>
                    <div>Email: delhi@unisathi.com</div>
                    <div>Hours: Monday – Saturday (10:00 AM – 6:00 PM IST)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {type === 'privacy' && (
            <>
              <p>
                UniSathi is committed to safeguarding the privacy and personal records of students and parents from Nepal. We collect necessary information—such as academic percentages, preferred degree, email address, and mobile number—solely to deliver accurate eligibility evaluations and admission guidance.
              </p>
              <h4 className="font-bold text-slate-900">1. Information We Collect</h4>
              <p>
                Student registration information (Name, Email, Phone number, Permanent address in Nepal), academic transcripts for eligibility assessment, and communication records with our counselors.
              </p>
              <h4 className="font-bold text-slate-900">2. No Public Disclosure of Contacts</h4>
              <p>
                In accordance with our community safety charter, private email addresses and phone numbers are never made public in our Connect With Students (CWS) Q&A feed or mentor directories.
              </p>
              <h4 className="font-bold text-slate-900">3. Data Retention and Deletion</h4>
              <p>
                You may request complete deletion of your account and uploaded documents at any time by contacting privacy@unisathi.com.
              </p>
            </>
          )}

          {type === 'terms' && (
            <>
              <p>
                By using UniSathi, you agree to our platform terms. UniSathi provides university discovery, comparative fee breakdowns, scholarship directories, and educational advisory services.
              </p>
              <h4 className="font-bold text-slate-900">Accuracy of Information</h4>
              <p>
                While UniSathi routinely audits official university bulletins and scholarship portals, university management reserves the right to alter tuition fees, seat quotas, and admission cutoffs. Students are advised to verify details against their official university admission letter.
              </p>
              <h4 className="font-bold text-slate-900">Community Conduct</h4>
              <p>
                Users participating in the Connect With Students (CWS) forum must adhere to respectful communication standards. Harassment, unauthorized commercial advertising, or impersonation will lead to immediate termination of platform privileges.
              </p>
            </>
          )}

          {type === 'disclaimer' && (
            <>
              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-2">
                <h4 className="font-bold">Official Regulatory Disclaimer</h4>
                <p>
                  UniSathi operates as an educational technology, course discovery, and informational platform. UniSathi does not claim to be a licensed educational consultancy until requisite statutory registration in the respective jurisdiction is finalized.
                </p>
              </div>
              <p>
                <strong>No Guaranteed Admission:</strong> Submitting an inquiry on UniSathi facilitates pre-admission review and document counseling. It is strictly distinct from an official enrollment or admission confirmed by an Indian university registrar.
              </p>
              <p>
                <strong>No Guaranteed Scholarships or Employment:</strong> UniSathi displays verified public criteria for Indian Embassy (COMPEX/ICCR) and university merit waivers. Meeting stated criteria does not guarantee award selection, which remains the sole prerogative of the awarding institution or government body.
              </p>
            </>
          )}

          {type === 'doc-policy' && (
            <>
              <p>
                To provide pre-admission eligibility checks and ensure SAARC fee waiver qualifications, UniSathi allows students to upload digital copies of their SEE marksheets, Class 12 transcripts, and Nepali citizenship certificates.
              </p>
              <h4 className="font-bold text-slate-900">Document Security Safeguards:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Uploaded files are stored in private storage containers with role-based staff access restrictions.</li>
                <li>Documents are never shared with external advertisers or unauthorized third parties.</li>
                <li>Transcripts are shared strictly with the authorized admissions office of the university chosen by the student, and only after explicit student consent.</li>
                <li>Watermarked copies may be generated during pre-check verification to prevent unauthorized duplication.</li>
              </ul>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 pt-3 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0A192F] text-white text-xs font-bold hover:bg-[#1E3A8A] transition-colors"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};
