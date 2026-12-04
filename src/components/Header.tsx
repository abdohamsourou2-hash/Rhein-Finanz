import React, { useState } from 'react';
import {
  Phone,
  MessageSquare,
  Menu,
  X,
  MapPin,
  Calculator,
  CreditCard,
  Building2,
  Zap,
  Home,
  FolderUp,
  HelpCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeaderProps {
  onOpenPortal: (event?: React.MouseEvent) => void;
}

const MOBILE_JUMP_LINKS = [
  { href: '#zinsrechner', label: 'Baufinanzierung' },
  { href: '#privatkredit', label: 'Privatkredit' },
  { href: '#unternehmensfinanzierung', label: 'Firmenkredit' },
  { href: '#strom-gas', label: 'Strom/Gas' },
  { href: '#wertrechner', label: 'Immobilie' },
];

export default function Header({ onOpenPortal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#1E2229]/10 shadow-xs">
      {/* Desktop Top Utility Bar – auf Mobile ausgeblendet, damit kein Überlauf & geringe Sticky-Höhe */}
      <div className="hidden md:block bg-[#1E2229] text-white text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-gray-200 min-w-0">
            <span className="flex items-center gap-1.5 font-medium text-white truncate">
              <MapPin className="w-3.5 h-3.5 text-[#c4a323] shrink-0" />
              <span>{SITE_CONFIG.fullAddress}</span>
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-300 truncate">
              {SITE_CONFIG.appointmentNote}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold shrink-0">
            <a
              href="#/kundenportal"
              onClick={onOpenPortal}
              className="flex items-center gap-1.5 text-[#e8c760] hover:text-white transition-colors font-bold whitespace-nowrap"
              title="Kundenportal öffnen und Finanzierungsunterlagen digital übermitteln"
            >
              <FolderUp className="w-3.5 h-3.5 text-[#c4a323] shrink-0" />
              <span>Kundenportal</span>
            </a>
            <span className="text-gray-600">|</span>
            <a
              href={SITE_CONFIG.phoneLandlineHref}
              className="flex items-center gap-1.5 text-white hover:text-[#e8c760] transition-colors whitespace-nowrap"
              title="Festnetz Büro Meckenheim anrufen"
            >
              <Phone className="w-3.5 h-3.5 text-[#c4a323] shrink-0" />
              <span>{SITE_CONFIG.phoneLandlineDisplay}</span>
            </a>
            <span className="text-gray-600">|</span>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#25D366] hover:brightness-110 font-bold transition-all whitespace-nowrap"
              title="Per WhatsApp schreiben"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-[#25D366] shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[74px] gap-2 xl:gap-6 w-full">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0 min-w-0">
            <a
              href="#"
              className="flex items-center gap-2.5 group focus:outline-hidden"
              aria-label="Rhein-Finanz Startseite"
            >
              <img
                src="/logo.svg"
                alt="Rhein-Finanz Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-lg sm:text-xl font-black tracking-tight text-[#1E2229] leading-none">
                  Rhein<span className="text-[#c4a323]">-</span>Finanz
                </span>
                <span className="text-[11px] font-semibold text-[#5a6270] mt-0.5 truncate">
                  Baufinanzierung &amp; Kredite
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation – ausschließlich kundenrelevante Punkte (Karriere nur im Footer) */}
          <nav
            aria-label="Hauptnavigation"
            className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5"
          >
            <a
              href="#zinsrechner"
              className="px-2.5 py-2 text-sm font-bold text-[#1E2229] hover:text-[#9c8016] hover:bg-gray-100/80 rounded-lg transition-colors whitespace-nowrap"
            >
              Baufinanzierung
            </a>
            <a
              href="#privatkredit"
              className="px-2.5 py-2 text-sm font-semibold text-[#1E2229] hover:text-[#9c8016] hover:bg-gray-100/80 rounded-lg transition-colors whitespace-nowrap"
            >
              Privatkredit
            </a>
            <a
              href="#unternehmensfinanzierung"
              className="px-2.5 py-2 text-sm font-semibold text-[#1E2229] hover:text-[#9c8016] hover:bg-gray-100/80 rounded-lg transition-colors whitespace-nowrap"
            >
              Firmenkredit
            </a>
            <a
              href="#strom-gas"
              className="px-2.5 py-2 text-sm font-semibold text-[#1E2229] hover:text-[#9c8016] hover:bg-gray-100/80 rounded-lg transition-colors whitespace-nowrap"
            >
              Strom &amp; Gas
            </a>
            <a
              href="#wertrechner"
              className="px-2.5 py-2 text-sm font-semibold text-[#1E2229] hover:text-[#9c8016] hover:bg-gray-100/80 rounded-lg transition-colors whitespace-nowrap"
            >
              Immobilienwert
            </a>
            <a
              href="#faq"
              className="px-2.5 py-2 text-sm font-semibold text-[#1E2229] hover:text-[#9c8016] hover:bg-gray-100/80 rounded-lg transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
          </nav>

          {/* Desktop Primary Action */}
          <div className="hidden lg:flex items-center justify-end gap-2 shrink-0">
            <a
              href="#kontakt"
              id="header-callback-cta"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl font-bold text-sm text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-xs whitespace-nowrap"
            >
              Rückruf anfordern
            </a>
          </div>

          {/* Mobile Compact Actions (< lg) – kein Abschneiden, klare 44px Touch-Flächen */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <a
              href={SITE_CONFIG.phoneLandlineHref}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors"
              aria-label={`Anrufen: ${SITE_CONFIG.phoneLandlineDisplay}`}
            >
              <Phone className="w-5 h-5" />
            </a>

            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-white bg-[#25D366] hover:bg-[#20ba59] transition-colors"
              aria-label="WhatsApp Nachricht senden"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#1E2229] hover:bg-gray-100 focus:outline-hidden transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Jump Bar (< lg): Direktzugriff auf alle Kernbereiche ohne horizontales Abschneiden */}
      <nav
        aria-label="Schnellnavigation"
        className="lg:hidden border-t border-gray-200/80 bg-[#F8F9FA]"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2 no-scrollbar">
          {MOBILE_JUMP_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 inline-flex items-center px-3 py-1.5 min-h-[36px] rounded-lg bg-white border border-gray-200 text-xs font-semibold text-[#1E2229] active:bg-[#c4a323]/20 hover:border-[#c4a323] transition-colors whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Dropdown Drawer (< lg) – ohne Karriere/Partner, nur Kunden-Themen */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-1.5 shadow-lg max-h-[75vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-[#5a6270] px-2 pt-1 pb-1">
            Leistungen &amp; Rechner
          </div>

          <a
            href="#zinsrechner"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-semibold text-[#1E2229] hover:bg-gray-50 transition-colors"
          >
            <Calculator className="w-5 h-5 text-[#9c8016] shrink-0" />
            <span>Baufinanzierung &amp; Zinsrechner</span>
          </a>

          <a
            href="#wertrechner"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-semibold text-[#1E2229] hover:bg-gray-50 transition-colors"
          >
            <Home className="w-5 h-5 text-[#9c8016] shrink-0" />
            <span>Immobilienwertermittlung</span>
          </a>

          <a
            href="#privatkredit"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-semibold text-[#1E2229] hover:bg-gray-50 transition-colors"
          >
            <CreditCard className="w-5 h-5 text-[#9c8016] shrink-0" />
            <span>Privatkredit &amp; Umschuldung</span>
          </a>

          <a
            href="#unternehmensfinanzierung"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-semibold text-[#1E2229] hover:bg-gray-50 transition-colors"
          >
            <Building2 className="w-5 h-5 text-[#9c8016] shrink-0" />
            <span>Firmenkredit &amp; Gewerbe</span>
          </a>

          <a
            href="#strom-gas"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-semibold text-[#1E2229] hover:bg-gray-50 transition-colors"
          >
            <Zap className="w-5 h-5 text-[#9c8016] shrink-0" />
            <span>Strom- &amp; Gastarife</span>
          </a>

          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-semibold text-[#1E2229] hover:bg-gray-50 transition-colors"
          >
            <HelpCircle className="w-5 h-5 text-[#9c8016] shrink-0" />
            <span>Häufige Fragen (FAQ)</span>
          </a>

          <div className="pt-2 border-t border-gray-100">
            <a
              href="#/kundenportal"
              onClick={(e) => {
                setMobileMenuOpen(false);
                onOpenPortal(e);
              }}
              className="flex items-center gap-3 p-3 min-h-[48px] rounded-xl text-base font-bold text-[#1E2229] bg-[#FAF6E8] border border-[#E6D69C] hover:bg-[#F4ECD2] transition-colors"
            >
              <FolderUp className="w-5 h-5 text-[#9c8016] shrink-0" />
              <span>Kundenportal (Unterlagen senden)</span>
            </a>
          </div>

          <div className="pt-3 grid grid-cols-1 gap-2">
            <a
              href="#kontakt"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 min-h-[48px] text-sm font-bold text-[#1E2229] bg-[#c4a323] rounded-xl"
            >
              Rückruf anfordern
            </a>
            <a
              href={SITE_CONFIG.phoneLandlineHref}
              className="flex items-center justify-center gap-2 w-full py-3 min-h-[48px] text-sm font-semibold text-[#1E2229] bg-gray-100 rounded-xl"
            >
              <Phone className="w-4 h-4 text-[#9c8016]" />
              {SITE_CONFIG.phoneLandlineDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
