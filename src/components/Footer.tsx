import React from 'react';
import { UniSathiLogo } from './UniSathiLogo.tsx';
import { useUniSathi, NavigationTab } from '../context/UniSathiContext.tsx';
import { LegalModalType } from './LegalModals.tsx';

interface FooterProps {
  onOpenLegal: (type: LegalModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const { setActiveTab } = useUniSathi();

  const handleNav = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A192F] text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* 1. Brand & Advisory Helplines */}
          <div className="lg:col-span-2 space-y-4">
            <UniSathiLogo size="lg" showTagline={true} theme="dark" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              UniSathi is the trusted education platform for Nepali students planning higher education in India. 100% verified fees, official scholarship guidance, and senior student connections.
            </p>

            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-300">
              <div className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700/60">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Nepal Helpline</span>
                <span className="font-bold text-white">+977 1 4412345 / 9801234567</span>
              </div>
              <div className="bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700/60">
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Delhi Desk</span>
                <span className="font-bold text-white">+91 11 23345678</span>
              </div>
            </div>
          </div>

          {/* 2. Platform Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('universities')}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Explore Universities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('compare')}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Compare Universities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('scholarships')}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Explore Scholarships
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('unimatch')}
                  className="text-orange-400 font-semibold hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Try with Match (UniMatch)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('connect')}
                  className="hover:text-orange-400 transition-colors cursor-pointer"
                >
                  Connect with Students
                </button>
              </li>
            </ul>
          </div>

          {/* 3. Legal & Trust */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Legal & Trust
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About UniSathi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Advisory Desks
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('disclaimer')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Regulatory Disclaimer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean concise disclaimer */}
        <div className="py-3 px-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400">
          <strong>Notice:</strong> UniSathi is an educational guidance & university discovery platform. All fee structures and scholarship criteria are verified from public registrar releases. University admission decisions remain under the sole jurisdiction of the respective institution.
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} UniSathi. One Dream | One Journey | One Sathi.
          </div>

          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Built for Nepali students studying in India</span>
            <span>🇳🇵 🤝 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
