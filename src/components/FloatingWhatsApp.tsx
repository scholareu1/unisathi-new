import React, { useState } from 'react';
import { MessageCircle, X, Send, ShieldCheck, ArrowRight } from 'lucide-react';

interface FloatingWhatsAppProps {
  onOpenCareerChat?: () => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ onOpenCareerChat }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Free Admission Guidance for 2026');
  const [studentName, setStudentName] = useState('');
  const [studentCity, setStudentCity] = useState('');
  const [consentChecked, setConsentChecked] = useState(true);

  // Official UniSathi WhatsApp Helpline number (Kathmandu-Delhi Student Helpdesk)
  const officialWhatsAppNumber = '9779801234567';

  const topics = [
    'Free Admission Guidance for 2026',
    'Scholarship Eligibility (COMPEX / ICCR / SAARC)',
    'NEB Equivalence & Degree Recognition in Nepal',
    'Hostel and Monthly Expense Consultation'
  ];

  const handleLaunchWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentChecked) return;

    const message = `Namaste UniSathi! My name is ${studentName || 'a student'} from ${studentCity || 'Nepal'}. I would like assistance with: ${selectedTopic}. Please guide me on Indian university admissions.`;
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${officialWhatsAppNumber}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
          title="Chat on WhatsApp with UniSathi Counselor"
          aria-label="Open WhatsApp Chat"
        >
          {/* Animated Ping Ring */}
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 ring-2 ring-white"></span>
          </span>

          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 2C6.496 2 2 6.502 2 12.046c0 1.77.462 3.498 1.34 5.02L2 22l5.093-1.336a10.01 10.01 0 0 0 4.938 1.282h.004c5.533 0 10.03-4.502 10.03-10.046 0-2.684-1.045-5.207-2.942-7.106A9.99 9.99 0 0 0 12.031 2zm5.856 14.195c-.244.686-1.42 1.309-1.968 1.391-.508.077-1.168.109-1.888-.122-.435-.139-.994-.325-1.72-.64-3.04-1.32-5.01-4.42-5.163-4.625-.15-.205-1.238-1.648-1.238-3.144 0-1.496.78-2.232 1.057-2.54.277-.308.607-.385.808-.385.202 0 .405.002.583.01.188.009.439-.072.687.525.257.618.877 2.14.954 2.298.077.158.129.344.025.55-.103.206-.154.334-.308.514-.154.18-.324.402-.463.54-.154.154-.315.321-.135.63.18.309.8 1.32 1.716 2.136 1.178 1.05 2.17 1.374 2.478 1.528.308.154.49.129.672-.078.18-.206.772-.9.977-1.209.206-.308.411-.257.69-.154.277.103 1.765.832 2.068.983.303.151.505.228.58.356.075.128.075.74-.169 1.426z" />
          </svg>

          <span className="hidden sm:inline font-bold text-xs tracking-wide">
            Chat on WhatsApp
          </span>
        </button>
      )}

      {/* WhatsApp Modal Dialog */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-80 sm:w-96 overflow-hidden animate-scaleUp text-slate-800">
          {/* Header */}
          <div className="bg-[#0A192F] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center p-1.5 shrink-0 shadow-md">
                <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 2C6.496 2 2 6.502 2 12.046c0 1.77.462 3.498 1.34 5.02L2 22l5.093-1.336a10.01 10.01 0 0 0 4.938 1.282h.004c5.533 0 10.03-4.502 10.03-10.046 0-2.684-1.045-5.207-2.942-7.106A9.99 9.99 0 0 0 12.031 2z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight text-white">UniSathi Advisory Helpline</h4>
                <span className="text-[10px] text-emerald-400 font-medium">Official Kathmandu & Delhi Desk</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleLaunchWhatsApp} className="p-4 space-y-3.5 text-xs">
            <p className="text-slate-600 text-xs">
              Connect directly with a dedicated counselor for Nepali student admissions in India.
            </p>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Suman Thapa"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Home City in Nepal
              </label>
              <input
                type="text"
                required
                value={studentCity}
                onChange={(e) => setStudentCity(e.target.value)}
                placeholder="e.g. Kathmandu / Pokhara / Chitwan"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                Topic of Inquiry
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-xs bg-white"
              >
                {topics.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Consent requirement (Prompt #11) */}
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600"
                />
                <span className="leading-tight">
                  I consent to receive application assistance and status notifications via WhatsApp.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={!consentChecked || !studentName.trim() || !studentCity.trim()}
              className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                consentChecked && studentName.trim() && studentCity.trim()
                  ? 'bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp Conversation</span>
            </button>

            {onOpenCareerChat && (
              <div className="pt-2 text-center border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenCareerChat();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>Chat with In-App Career Counselor &gt;</span>
                </button>
              </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
};
