/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UniSathiProvider, useUniSathi } from './context/UniSathiContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { HomeView } from './components/HomeView.tsx';
import { UniversityDirectory } from './components/UniversityDirectory.tsx';
import { UniversityCompareView } from './components/UniversityCompareView.tsx';
import { ScholarshipDirectory } from './components/ScholarshipDirectory.tsx';
import { UniMatchWizard } from './components/UniMatchWizard.tsx';
import { ConnectWithStudents } from './components/ConnectWithStudents.tsx';
import { AdmissionAssistanceView } from './components/AdmissionAssistanceView.tsx';
import { UserDashboard } from './components/UserDashboard.tsx';
import { AdminDashboard } from './components/AdminDashboard.tsx';
import { UniversityDetailModal } from './components/UniversityDetailModal.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { Footer } from './components/Footer.tsx';
import { LegalModal, LegalModalType } from './components/LegalModals.tsx';

import { CareerAdviceChatModal } from './components/CareerAdviceChatModal.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { CommunityScholarshipDownloadModal } from './components/CommunityScholarshipDownloadModal.tsx';

function UniSathiApp() {
  const { 
    activeTab, 
    setActiveTab,
    selectedUniForModal, 
    setSelectedUniForModal,
    startAdmissionInquiry 
  } = useUniSathi();

  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const [isCareerChatOpen, setIsCareerChatOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCommunityModalOpen, setIsCommunityModalOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [globalStream, setGlobalStream] = useState('All');

  const handleHeroSearch = (query: string) => {
    setGlobalSearch(query);
    setActiveTab('universities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectStream = (stream: string) => {
    setGlobalStream(stream);
    setActiveTab('universities');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar 
        onOpenContact={() => setLegalModal('contact')} 
        onOpenAbout={() => setLegalModal('about')}
        onOpenCareerChat={() => setIsCareerChatOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            onSearch={handleHeroSearch}
            onSelectStream={handleSelectStream}
            onOpenCareerChat={() => setIsCareerChatOpen(true)}
            onOpenCommunityModal={() => setIsCommunityModalOpen(true)}
          />
        )}

        {activeTab === 'universities' && (
          <UniversityDirectory 
            initialSearch={globalSearch}
            initialStream={globalStream}
          />
        )}

        {activeTab === 'compare' && <UniversityCompareView />}

        {activeTab === 'scholarships' && <ScholarshipDirectory />}

        {activeTab === 'unimatch' && <UniMatchWizard />}

        {activeTab === 'connect' && <ConnectWithStudents />}

        {activeTab === 'admission' && <AdmissionAssistanceView />}

        {activeTab === 'dashboard' && <UserDashboard />}

        {activeTab === 'admin' && <AdminDashboard />}
      </main>

      {/* University Detail Modal */}
      {selectedUniForModal && (
        <UniversityDetailModal
          university={selectedUniForModal}
          onClose={() => setSelectedUniForModal(null)}
          onApplyCourse={(uni, course) => {
            setSelectedUniForModal(null);
            startAdmissionInquiry(uni, course);
          }}
        />
      )}

      {/* Legal & Informational Modals */}
      {legalModal && (
        <LegalModal
          type={legalModal}
          onClose={() => setLegalModal(null)}
        />
      )}

      {/* Free Career Advice In-App Chat Modal */}
      <CareerAdviceChatModal
        isOpen={isCareerChatOpen}
        onClose={() => setIsCareerChatOpen(false)}
      />

      {/* Student Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      {/* Community Phone Verification & 50+ Scholarships Download Modal */}
      <CommunityScholarshipDownloadModal
        isOpen={isCommunityModalOpen}
        onClose={() => setIsCommunityModalOpen(false)}
      />

      {/* Floating WhatsApp & Helpdesk */}
      <FloatingWhatsApp onOpenCareerChat={() => setIsCareerChatOpen(true)} />

      {/* Professional Footer */}
      <Footer onOpenLegal={(type) => setLegalModal(type)} />
    </div>
  );
}

export default function App() {
  return (
    <UniSathiProvider>
      <UniSathiApp />
    </UniSathiProvider>
  );
}
