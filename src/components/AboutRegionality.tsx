import { CheckCircle2, UserCheck } from 'lucide-react';
import AdvisorPortrait from './AdvisorPortrait';
import { SITE_CONFIG } from '../config/siteConfig';

export default function AboutRegionality() {
  return (
    <section
      id="ueber-uns"
      className="py-16 lg:py-20 bg-white border-b border-gray-200 scroll-mt-20"
    >
      <div id="regionalitaet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Ihr persönlicher Ansprechpartner in Meckenheim
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E2229] tracking-tight">
            Bei Rhein-Finanz sprechen Sie direkt mit dem Inhaber
          </h2>
          <p className="text-base text-[#4A505C] leading-relaxed">
            Kein Callcenter, keine wechselnden Sachbearbeiter – eine persönliche Beratung auf Augenhöhe für Meckenheim, Bonn und den Rhein-Sieg-Kreis.
          </p>
        </div>

        {/* Advisor Portrait & Story Card */}
        <div className="bg-[#F8F9FA] rounded-2xl border border-gray-200 shadow-xs p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Portrait Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <AdvisorPortrait variant="about" />

              <div className="mt-4 text-center space-y-0.5">
                <span className="text-sm font-bold text-[#1E2229] flex items-center justify-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#9c8016]" />
                  {SITE_CONFIG.ownerName} · Bankkaufmann
                </span>
                <span className="block text-sm text-[#4A505C]">
                  Über 15 Jahre Erfahrung · {SITE_CONFIG.city}
                </span>
              </div>
            </div>

            {/* Story & Philosophy Column */}
            <div className="lg:col-span-8 space-y-4">
              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1E2229] tracking-tight leading-snug">
                „Wir finden Finanzierungslösungen, wo klassische Hausbanken abwinken.“
              </blockquote>

              <div className="space-y-3.5 text-[#374151] text-base leading-relaxed">
                <p>
                  Mein Name ist <strong className="text-[#1E2229]">Hamo Hussein</strong>. Als gelernter{' '}
                  <strong className="text-[#1E2229]">Bankkaufmann</strong> mit über 15 Jahren praktischer Erfahrung im Bank- und Kreditwesen kenne ich die internen Prüfungs- und Vergabekriterien von Kreditabteilungen aus eigener Praxis.
                </p>
                <p>
                  Wer heute eine Immobilie finanzieren möchte, erlebt bei Filialbanken häufig starre Schablonen und lange Wartezeiten – besonders wenn die eigene Situation nicht in jedes Standardraster passt. Genau deshalb habe ich{' '}
                  <strong className="text-[#1E2229]">Rhein-Finanz</strong> gegründet.
                </p>
                <p>
                  In meinem Büro in der{' '}
                  <strong className="text-[#1E2229]">{SITE_CONFIG.fullAddress}</strong> betrachte ich Ihre Situation ganzheitlich und vergleiche für Sie unabhängig über 400 Darlehensgeber inklusive KfW-Fördermitteln – sowie über 20 spezialisierte Partnerbanken im Privatkredit. Ob Kauf, Neubau, Anschlussfinanzierung oder Immobilienbewertung: Sie erhalten von mir eine klare, ehrliche Einschätzung ohne unnötige Hürden.
                </p>
              </div>

              {/* Kompakter 4-Punkte-Überblick */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-gray-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9c8016] shrink-0 mt-1" />
                  <span className="text-sm font-medium text-[#1E2229]">
                    Ausgebildeter Bankkaufmann mit über 15 Jahren Praxis
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-gray-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9c8016] shrink-0 mt-1" />
                  <span className="text-sm font-medium text-[#1E2229]">
                    Persönlich in Meckenheim – {SITE_CONFIG.appointmentNote}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-gray-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9c8016] shrink-0 mt-1" />
                  <span className="text-sm font-medium text-[#1E2229]">
                    Erlaubnis nach § 34i &amp; § 34c GewO
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-gray-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9c8016] shrink-0 mt-1" />
                  <span className="text-sm font-medium text-[#1E2229]">
                    Über 400 Darlehensgeber &amp; KfW-Fördermittel im Vergleich
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
