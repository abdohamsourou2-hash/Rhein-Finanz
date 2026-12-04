import React from 'react';
import { PhoneCall, FileSearch, CheckCircle2, FolderUp, ArrowRight } from 'lucide-react';

interface ProcessStepsProps {
  onOpenPortal?: (event?: React.MouseEvent) => void;
}

export default function ProcessSteps({ onOpenPortal }: ProcessStepsProps) {
  const steps = [
    {
      number: '01',
      label: 'Schritt 1',
      title: 'Kostenloses Erstgespräch, 15 Minuten, telefonisch oder vor Ort',
      description:
        'Wir klären in Ruhe Ihr Vorhaben, Ihr Budget und Ihre Fragen – telefonisch, per Videogespräch oder persönlich im Büro in Meckenheim. Ohne Vorbereitungspflicht und ohne Kosten.',
      icon: PhoneCall,
    },
    {
      number: '02',
      label: 'Schritt 2',
      title: 'Ich hole Angebote für Sie ein und erkläre Ihnen die Unterschiede',
      description:
        'Auf Basis Ihrer Angaben vergleiche ich für Sie über 400 Darlehensgeber. Ich bereite die passenden Angebote verständlich auf und zeige Ihnen klar die Unterschiede bei Zins, Tilgung, Laufzeit und Sondertilgung.',
      icon: FileSearch,
    },
    {
      number: '03',
      label: 'Schritt 3',
      title: 'Sie entscheiden, ich begleite Sie bis zur Auszahlung und zum Notartermin',
      description:
        'Sie wählen in Ruhe die Lösung, die zu Ihnen passt. Danach übernehme ich die gesamte Abstimmung mit der Bank und begleite Sie persönlich bis zum Notartermin und zur Auszahlung.',
      icon: CheckCircle2,
    },
  ];

  return (
    <section
      id="ablauf"
      className="py-16 lg:py-20 bg-[#F8F9FA] border-b border-gray-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Klarer Ablauf ohne Umwege
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E2229] tracking-tight">
            In 3 Schritten zu Ihrer Finanzierung
          </h2>
          <p className="text-base text-[#4A505C] leading-relaxed">
            Vom ersten 15-Minuten-Gespräch bis zur Auszahlung haben Sie immer einen festen Ansprechpartner an Ihrer Seite.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <div className="hidden md:block absolute top-14 left-1/6 right-1/6 h-[2px] bg-gradient-to-r from-[#c4a323]/20 via-[#c4a323] to-[#c4a323]/20 -z-0" />

          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.number}
                className="relative z-10 bg-white rounded-2xl p-6 sm:p-7 border border-gray-200 shadow-xs hover:border-[#c4a323]/60 transition-colors flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-3xl font-black text-[#9c8016] font-mono tracking-tighter">
                    {st.number}
                  </span>
                  <div className="w-11 h-11 rounded-xl bg-[#1E2229] text-[#c4a323] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <span className="text-xs font-bold text-[#5a6270] uppercase tracking-wider mb-1.5">
                  {st.label}
                </span>

                <h3 className="text-lg font-bold text-[#1E2229] leading-snug mb-3">
                  {st.title}
                </h3>

                <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                  {st.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Kompakter Einstieg für Erstgespräch oder digitalen Unterlagen-Upload */}
        <div className="mt-10 bg-[#1E2229] rounded-2xl p-6 sm:p-7 text-white flex flex-col md:flex-row items-center justify-between gap-5 border border-[#c4a323]/30">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-white mb-1">
              Sie möchten direkt starten oder bereits Unterlagen einreichen?
            </h3>
            <p className="text-sm text-gray-300">
              Vereinbaren Sie ein unverbindliches Erstgespräch oder senden Sie vorhandene Unterlagen verschlüsselt über unser Kundenportal.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl font-bold text-sm text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors whitespace-nowrap"
            >
              <span>Erstgespräch anfragen</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            {onOpenPortal && (
              <a
                href="#/kundenportal"
                onClick={onOpenPortal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl font-semibold text-sm text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors whitespace-nowrap"
              >
                <FolderUp className="w-4 h-4 text-[#e2c248] shrink-0" />
                <span>Unterlagen im Kundenportal senden</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
