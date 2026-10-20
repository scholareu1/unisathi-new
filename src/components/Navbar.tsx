import React, { useState } from 'react';
import { 
  Compass, 
  Layers, 
  Award, 
  Sparkles, 
  Users, 
  FileText, 
  Menu, 
  X, 
  ShieldCheck, 
  User as UserIcon,
  HelpCircle,
  PhoneCall
} from 'lucide-react';
import { UniSathiLogo } from './UniSathiLogo.tsx';
import { CurrencyToggle } from './CurrencyToggle.tsx';
import { useUniSathi, NavigationTab } from '../context/UniSathiContext.tsx';

export const Navbar: React.FC<{ 
  onOpenContact: () => void;
  onOpenAbout: () => void;
  onOpenCareerChat: () => void;
  onOpenAuth: () => void;
}> = ({ onOpenContact, onOpenAbout, onOpenCareerChat, onOpenAuth }) => {
  const { 
    activeTab, 
    setActiveTab, 
    compareList, 
    currentUser, 
    isAdmin, 
    toggleAdminMode 
  } = useUniSathi();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavigationTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Home', icon: <Compass className="w-4 h-4" /> },
    { id: 'universities', label: 'Universities', icon: <Compass className="w-4 h-4" /> },
    { id: 'scholarships', label: 'Scholarships', icon: <Award className="w-4 h-4" /> },
    { id: 'connect', label: 'Student Connect', icon: <Users className="w-4 h-4" /> },
    { 
      id: 'compare', 
      label: 'Compare', 
      icon: <Layers className="w-4 h-4" />,
      badge: compareList.length > 0 ? `${compareList.length}` : undefined 
    },
    { 
      id: 'unimatch', 
      label: 'UniMatch', 
      icon: <Sparkles className="w-4 h-4 text-orange-500" />,
      badge: 'Smart' 
    }
  ];

  const handleNavClick = (tabId: NavigationTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner Notice for Nepali Students */}
      <div className="bg-[#0A192F] text-slate-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-white">Admissions Open 2026:</span>
            <span className="text-slate-300">
              COMPEX & ICCR Embassy scholarship notices updated | 100% Free guidance for Nepali students
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3 shrink-0 text-slate-300">
            <button 
              type="button"
              onClick={onOpenContact}
              className="hover:text-white flex items-center gap-1 transition-colors text-[11px] sm:text-xs"
            >
              <PhoneCall className="w-3 h-3 text-orange-400" />
              <span>Kathmandu & Delhi Desks</span>
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={toggleAdminMode}
              className={`text-[11px] sm:text-xs px-2 py-0.5 rounded transition-colors flex items-center gap-1 ${
                isAdmin 
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>{isAdmin ? 'Admin View Active' : 'Staff Login'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left focus:outline-hidden"
          >
            <UniSathiLogo size="md" showTagline={true} />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#0A192F] bg-blue-50/80 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      item.id === 'unimatch'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-blue-600 text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#F97316] rounded-full" />
                  )}
                </button>
              );
            })}

            {/* About Link matching screenshot header */}
            <button
              type="button"
              onClick={onOpenAbout}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all"
            >
              About
            </button>

            {/* Career Advice Chat Trigger */}
            <button
              type="button"
              onClick={onOpenCareerChat}
              className="ml-1 px-3 py-1.5 rounded-xl bg-black hover:bg-slate-800 text-white text-xs font-bold shadow-xs flex items-center gap-1 transition-all"
            >
              <span>Career Advice &gt;</span>
            </button>
          </nav>

          {/* Right Action Cluster */}
          <div className="hidden sm:flex items-center gap-3">
            <CurrencyToggle />

            {/* User ID Badge & Dashboard Button */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{currentUser.userIdCode || 'UID-NP-9428'}</span>
                </span>

                <button
                  type="button"
                  onClick={() => handleNavClick('dashboard')}
                  className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border text-sm font-semibold transition-all ${
                    activeTab === 'dashboard'
                      ? 'border-orange-500 bg-orange-50/50 text-[#0A192F]'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                  }`}
                  title="Student Dashboard"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-600 text-white flex items-center justify-center font-bold text-xs ring-2 ring-white">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="text-left hidden md:block">
                    <div className="leading-tight text-xs text-slate-900 font-bold line-clamp-1">
                      {currentUser.name.split(' ')[0]}
                    </div>
                    <div className="text-[10px] text-emerald-700 font-bold leading-none">
                      Verified Student
                    </div>
                  </div>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-[#0A192F] hover:bg-[#1E3A8A] transition-colors"
              >
                Sign In / Register
              </button>
            )}

            {/* Admin Dashboard shortcut if admin */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavClick('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  activeTab === 'admin'
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Panel</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <CurrencyToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-orange-50 text-[#0A192F] font-bold border border-orange-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold bg-orange-100 text-orange-700">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCareerChat();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-black text-white font-bold text-sm shadow-xs"
            >
              <span>Free Expert Career Advice &gt;</span>
              <Sparkles className="w-4 h-4 text-orange-400" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAbout();
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-700 font-semibold hover:bg-slate-50 border border-slate-200"
            >
              <HelpCircle className="w-5 h-5 text-slate-500" />
              <span>About UniSathi</span>
            </button>

            {currentUser ? (
              <button
                type="button"
                onClick={() => handleNavClick('dashboard')}
                className="w-full flex items-center justify-between p-3 rounded-2xl text-slate-800 bg-slate-50 border border-slate-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-700 to-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-sm text-slate-900 leading-tight">
                      {currentUser.name}
                    </div>
                    <div className="text-[11px] font-mono font-bold text-emerald-700">
                      UID: {currentUser.userIdCode || 'UID-NP-9428'} • Verified
                    </div>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 rotate-[-90deg]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-[#0A192F] text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In / Register with Google</span>
              </button>
            )}

            {isAdmin && (
              <button
                type="button"
                onClick={() => handleNavClick('admin')}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Open Mobile Admin Panel (Edit Everything)</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
