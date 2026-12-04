import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import { ProofBar } from './components/ProofBar';
import MortgageCalculator from './components/MortgageCalculator';
import ProcessSteps from './components/ProcessSteps';
import AboutRegionality from './components/AboutRegionality';
import { WhyFreeSection } from './components/WhyFreeSection';
import CoreServices from './components/CoreServices';
import BankPartners from './components/BankPartners';
import ValueCalculator from './components/ValueCalculator';
import PersonalLoanSection from './components/PersonalLoanSection';
import BusinessFinanceSection from './components/BusinessFinanceSection';
import EnergySection from './components/EnergySection';
import { CentralFaqSection } from './components/CentralFaqSection';
import { ClosingCtaContact } from './components/ClosingCtaContact';
import Footer from './components/Footer';
import LegalModals from './components/LegalModals';
import MobileQuickBar from './components/MobileQuickBar';
import CookieConsent from './components/CookieConsent';
import CustomerPortal from './components/CustomerPortal';
import { CareerPage } from './components/CareerPage';
import { ActiveModal } from './types';

type ActiveRoute = 'home' | 'portal' | 'career';

const DEFAULT_TITLE =
  'Baufinanzierung in Meckenheim | Rhein-Finanz – Hamo Hussein';
const PORTAL_TITLE =
  'Kundenportal – Unterlagen digital übermitteln | Rhein-Finanz';
const CAREER_TITLE = 'Karriere & Partner werden | Rhein-Finanz';

function resolveRoute(): ActiveRoute {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);

  if (
    path === '/kundenportal' ||
    path === '/portal' ||
    hash === '#/kundenportal' ||
    hash === '#kundenportal' ||
    hash === '#/portal' ||
    hash === '#portal' ||
    params.get('portal') === '1' ||
    params.get('page') === 'kundenportal'
  ) {
    return 'portal';
  }

  if (
    path === '/karriere' ||
    path === '/partner-werden' ||
    hash === '#/karriere' ||
    hash === '#karriere' ||
    hash === '#/partner-werden' ||
    params.get('page') === 'karriere'
  ) {
    return 'career';
  }

  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() => resolveRoute());
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [isCookieSettingsOpen, setIsCookieSettingsOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(resolveRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (route === 'portal') {
      document.title = PORTAL_TITLE;
    } else if (route === 'career') {
      document.title = CAREER_TITLE;
    } else {
      document.title = DEFAULT_TITLE;
    }
  }, [route]);

  const handleNavigatePortal = (event?: React.MouseEvent) => {
    if (event) event.preventDefault();
    window.location.hash = '#/kundenportal';
    setRoute('portal');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateCareer = (event?: React.MouseEvent) => {
    if (event) event.preventDefault();
    window.location.hash = '#/karriere';
    setRoute('career');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateHome = (event?: React.MouseEvent) => {
    if (event) event.preventDefault();
    try {
      window.history.pushState({}, '', '/');
    } catch {
      window.location.hash = '';
    }
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenModal = (modal: ActiveModal) => {
    setActiveModal(modal);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleOpenCookieSettings = () => {
    setIsCookieSettingsOpen(true);
  };

  const handleCloseCookieSettings = () => {
    setIsCookieSettingsOpen(false);
  };

  if (route === 'portal') {
    return (
      <>
        <CustomerPortal
          onNavigateHome={handleNavigateHome}
          onOpenModal={handleOpenModal}
        />
        <LegalModals
          activeModal={activeModal}
          onClose={handleCloseModal}
          onSwitchModal={handleOpenModal}
        />
      </>
    );
  }

  if (route === 'career') {
    return <CareerPage onBackHome={handleNavigateHome} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#1E2229] overflow-x-hidden">
      {/* Header + Mobile Jump Bar */}
      <Header onOpenPortal={handleNavigatePortal} />

      {/* Hauptseite in verkaufspsychologischer Reihenfolge:
          Nutzen verstehen -> Vertrauen aufbauen -> Ablauf verstehen -> Einwände ausräumen -> Handeln */}
      <main className="grow">
        {/* 1. Hero mit Nutzen-Headline, Hamo-Hussein-Portrait, 1 Haupt-CTA & Google-Bewertung */}
        <HeroSection />

        {/* 2. Beweisleiste (Google 4,9 von 5, 15+ Jahre, 400+ Darlehensgeber, Meckenheim) */}
        <ProofBar />

        {/* 3. Baufinanzierungsrechner als Haupteinstieg mit 30-Sek.-Hinweis & 300.000-€-PAngV-Beispiel */}
        <MortgageCalculator onOpenModal={handleOpenModal} />

        {/* 4. Ablauf in 3 Schritten direkt nach dem Rechner */}
        <ProcessSteps onOpenPortal={handleNavigatePortal} />

        {/* 5. Inhaber-Block: Hamo Hussein */}
        <AboutRegionality />

        {/* 6. Einwandbehandlung: Warum ist die Beratung für Sie kostenlos? */}
        <WhyFreeSection />

        {/* [RESERVIERTER PLATZ FÜR KUNDENSTIMMEN – wird vom Inhaber später selbst ergänzt; bewusst kein sichtbarer Platzhalter] */}

        {/* 7. Leistungsübersicht (Baufinanzierung als Hauptleistung hervorgehoben) + Bankpartner-Auswahl */}
        <CoreServices />
        <BankPartners />

        {/* 8. Detailbereiche: Immobilienwert -> Privatkredit -> Firmenkredit -> Strom & Gas */}
        <ValueCalculator onOpenModal={handleOpenModal} />
        <PersonalLoanSection onOpenModal={handleOpenModal} />
        <BusinessFinanceSection onOpenModal={handleOpenModal} />
        <EnergySection onOpenModal={handleOpenModal} />

        {/* 9. Zentrale FAQ (inkl. Kosten, Schufa differenziert, Ablehnung, Unterlagen, Dauer & Privatkredit) */}
        <CentralFaqSection />

        {/* 10. Schluss-Call-to-Action & genau EIN Kontaktblock */}
        <ClosingCtaContact onOpenLegal={handleOpenModal} />
      </main>

      {/* Footer mit Erstinformation, Karriere-Unterseite, Kundenportal & unsichtbarer Registernummer */}
      <Footer
        onOpenModal={handleOpenModal}
        onOpenCookieSettings={handleOpenCookieSettings}
        onOpenPortal={handleNavigatePortal}
        onOpenCareer={handleNavigateCareer}
      />

      {/* Mobile Sticky Bottom CTA: genau ein klarer Rückruf-Button */}
      <MobileQuickBar />

      {/* DSGVO Cookie Banner */}
      <CookieConsent
        onOpenModal={handleOpenModal}
        isOpenExplicitly={isCookieSettingsOpen}
        onCloseExplicit={handleCloseCookieSettings}
      />

      {/* Rechtliche Modals */}
      <LegalModals
        activeModal={activeModal}
        onClose={handleCloseModal}
        onSwitchModal={handleOpenModal}
      />
    </div>
  );
}
