import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import BecomePartnerSection from './BecomePartnerSection';
import LegalModals from './LegalModals';
import { ActiveModal } from '../types';
import { SITE_CONFIG } from '../config/siteConfig';

interface CareerPageProps {
  onBackHome: (event?: React.MouseEvent) => void;
}

export const CareerPage: React.FC<CareerPageProps> = ({ onBackHome }) => {
  const [activeLegalModal, setActiveLegalModal] = useState<ActiveModal>(null);

  return (
    <div className="min-h-screen bg-[#14171D] text-white flex flex-col overflow-x-hidden">
      <header className="sticky top-0 z-40 bg-[#1E2229]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-200 hover:text-[#e2c248] transition-colors min-h-[44px] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Zurück zur Startseite
          </button>

          <a
            href="#/"
            onClick={onBackHome}
            className="flex items-center gap-2.5"
            aria-label="Rhein-Finanz Startseite"
          >
            <img
              src="/logo.svg"
              alt="Rhein-Finanz Logo"
              className="w-8 h-8 object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg font-black tracking-tight text-white">
              Rhein<span className="text-[#c4a323]">-</span>Finanz
            </span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <BecomePartnerSection />
      </main>

      <footer className="bg-[#16191f] border-t border-white/10 py-6 text-sm text-gray-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName} ·{' '}
            {SITE_CONFIG.ownerName}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveLegalModal('impressum')}
              className="hover:text-[#e2c248] transition-colors cursor-pointer"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalModal('datenschutz')}
              className="hover:text-[#e2c248] transition-colors cursor-pointer"
            >
              Datenschutz
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalModal('erstinformation')}
              className="hover:text-[#e2c248] transition-colors cursor-pointer"
            >
              Erstinformation (§ 34i/§ 34c)
            </button>
          </div>
        </div>
      </footer>

      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
        onSwitchModal={setActiveLegalModal}
      />
    </div>
  );
};
