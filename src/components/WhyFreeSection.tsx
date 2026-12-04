import React from 'react';
import { ShieldCheck, Scale, FileSearch, ArrowRight } from 'lucide-react';

export const WhyFreeSection: React.FC = () => {
  return (
    <section
      id="warum-kostenlos"
      className="py-14 sm:py-16 bg-[#F8F9FA] border-b border-gray-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016] mb-2">
              Klare Antwort auf eine berechtigte Frage
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2229] tracking-tight mb-4">
              Warum ist die Beratung für Sie kostenlos?
            </h2>
            <p className="text-base text-[#374151] leading-relaxed mb-4">
              Ganz offen gesagt: Meine Vergütung erhalte ich vom jeweiligen Darlehensgeber, sobald Ihre Finanzierung tatsächlich zustande kommt. Für Sie entstehen weder Beratungsgebühren noch versteckte Zusatzkosten – und die Zinskonditionen werden dadurch nicht teurer als bei einer direkten Anfrage.
            </p>
            <p className="text-base text-[#374151] leading-relaxed">
              Genau deshalb habe ich ein eigenes Interesse daran, dass Ihre Finanzierung wirklich zu Ihrer Lebenssituation passt und sauber durchgeht. Alle Konditionen, Laufzeiten, Nebenkosten und Unterschiede zwischen den Angeboten lege ich Ihnen vollständig offen, bevor Sie sich entscheiden.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-7 pt-7 border-t border-gray-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#c4a323]/12 flex items-center justify-center shrink-0">
                <Scale className="w-5 h-5 text-[#9c8016]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1E2229] mb-1">
                  Erfolgsabhängig durch die Bank
                </h3>
                <p className="text-sm text-[#4A505C] leading-relaxed">
                  Bezahlt werde ich erst vom Darlehensgeber, wenn Ihr Vertrag erfolgreich abgeschlossen wird.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#c4a323]/12 flex items-center justify-center shrink-0">
                <FileSearch className="w-5 h-5 text-[#9c8016]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1E2229] mb-1">
                  Alle Konditionen auf dem Tisch
                </h3>
                <p className="text-sm text-[#4A505C] leading-relaxed">
                  Sie sehen Sollzins, Effektivzins, Tilgung und Sondertilgungsrechte im direkten Vergleich.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#c4a323]/12 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#9c8016]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1E2229] mb-1">
                  Kein Abschlussdruck
                </h3>
                <p className="text-sm text-[#4A505C] leading-relaxed">
                  Wenn kein Angebot für Sie passt, endet das Gespräch ohne Kosten und ohne Verpflichtung.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 pt-5 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#4A505C]">
              Sie möchten wissen, welche Darlehensgeber für Ihr Vorhaben infrage kommen?
            </p>
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 bg-[#1E2229] hover:bg-[#2a303c] text-white text-sm font-semibold px-5 py-3 min-h-[44px] rounded-xl transition-colors shrink-0"
            >
              Unverbindliches Erstgespräch anfragen
              <ArrowRight className="w-4 h-4 text-[#c4a323]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
