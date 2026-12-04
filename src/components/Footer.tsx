import React from 'react';
import {
  MapPin,
  ShieldCheck,
  CalendarClock,
  FolderUp,
  Briefcase,
} from 'lucide-react';
import { ActiveModal } from '../types';
import { SITE_CONFIG } from '../config/siteConfig';

interface FooterProps {
  onOpenModal: (modal: ActiveModal) => void;
  onOpenCookieSettings?: () => void;
  onOpenPortal?: (event?: React.MouseEvent) => void;
  onOpenCareer?: (event?: React.MouseEvent) => void;
}

export default function Footer({
  onOpenModal,
  onOpenCookieSettings,
  onOpenPortal,
  onOpenCareer,
}: FooterProps) {
  const registerNumber = SITE_CONFIG.VERMITTLER_REGISTER_NUMMER.trim();

  return (
    <footer className="bg-[#16191f] text-white border-t border-white/10 pt-14 pb-24 lg:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid – alle Texte mind. 14px (text-sm) mit hohem Kontrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Erlaubnis */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.svg"
                alt="Rhein-Finanz Logo"
                className="w-10 h-10 object-contain shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-xl font-black tracking-tight text-white block">
                  Rhein<span className="text-[#c4a323]">-</span>Finanz
                </span>
                <span className="text-sm font-semibold text-[#e2c248]">
                  Inhaber {SITE_CONFIG.ownerName}
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-200 leading-relaxed max-w-md">
              Persönliche Baufinanzierung, Privatkredite, Firmenkredite, Immobilienwertermittlung sowie Strom- und Gasvergleiche für Meckenheim, Bonn und den Rhein-Sieg-Kreis.
            </p>

            <div className="space-y-1.5 text-sm text-gray-200">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#e2c248] shrink-0" />
                <span>Erlaubnis nach § 34i &amp; § 34c GewO</span>
              </div>
              {registerNumber && (
                <div className="pl-6 text-sm text-gray-300">
                  Vermittlerregister-Nr.: {registerNumber}
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Standort & Termine */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Standort Meckenheim
            </h4>

            <ul className="space-y-3 text-sm text-gray-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e2c248] shrink-0 mt-1" />
                <span>{SITE_CONFIG.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CalendarClock className="w-4 h-4 text-[#e2c248] shrink-0" />
                <span>{SITE_CONFIG.appointmentNote}</span>
              </li>
              <li>
                <a
                  href="#kontakt"
                  className="inline-flex items-center font-semibold text-[#e2c248] hover:underline py-1"
                >
                  Zum Kontakt &amp; Rückruf-Formular →
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation, Kundenportal & Karriere */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-2">
              Leistungen &amp; Service
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-200">
              <li>
                <a
                  href="#zinsrechner"
                  className="hover:text-[#e2c248] transition-colors"
                >
                  Baufinanzierungsrechner
                </a>
              </li>
              <li>
                <a
                  href="#wertrechner"
                  className="hover:text-[#e2c248] transition-colors"
                >
                  Immobilienwert berechnen
                </a>
              </li>
              <li>
                <a
                  href="#privatkredit"
                  className="hover:text-[#e2c248] transition-colors"
                >
                  Privatkredit &amp; Umschuldung
                </a>
              </li>
              <li>
                <a
                  href="#unternehmensfinanzierung"
                  className="hover:text-[#e2c248] transition-colors"
                >
                  Firmenkredit &amp; Gewerbe
                </a>
              </li>
              <li>
                <a
                  href="#strom-gas"
                  className="hover:text-[#e2c248] transition-colors"
                >
                  Strom- &amp; Gastarife
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hover:text-[#e2c248] transition-colors"
                >
                  Häufige Fragen (FAQ)
                </a>
              </li>
              <li className="pt-2 border-t border-white/10">
                <a
                  href="#/kundenportal"
                  onClick={onOpenPortal}
                  className="inline-flex items-center gap-2 font-semibold text-[#e2c248] hover:underline"
                >
                  <FolderUp className="w-4 h-4 shrink-0" />
                  <span>Kundenportal (Unterlagen senden)</span>
                </a>
              </li>
              <li>
                <a
                  href="#/karriere"
                  onClick={onOpenCareer}
                  className="inline-flex items-center gap-2 text-gray-200 hover:text-[#e2c248] transition-colors"
                >
                  <Briefcase className="w-4 h-4 text-[#e2c248] shrink-0" />
                  <span>Karriere / Partner werden</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Rechtliches (>=14px, hoher Kontrast) */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName} ·{' '}
            {SITE_CONFIG.ownerName}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-medium">
            <button
              type="button"
              onClick={() => onOpenModal('impressum')}
              className="text-gray-200 hover:text-[#e2c248] transition-colors underline underline-offset-4 cursor-pointer min-h-[36px]"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('datenschutz')}
              className="text-gray-200 hover:text-[#e2c248] transition-colors underline underline-offset-4 cursor-pointer min-h-[36px]"
            >
              Datenschutzerklärung
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('erstinformation')}
              className="text-gray-200 hover:text-[#e2c248] transition-colors underline underline-offset-4 cursor-pointer min-h-[36px]"
            >
              Erstinformation (§ 34i/§ 34c)
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('agb')}
              className="text-gray-200 hover:text-[#e2c248] transition-colors underline underline-offset-4 cursor-pointer min-h-[36px]"
            >
              AGB &amp; Widerruf
            </button>
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="text-gray-200 hover:text-[#e2c248] transition-colors underline underline-offset-4 cursor-pointer min-h-[36px]"
              >
                Cookie-Einstellungen
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
