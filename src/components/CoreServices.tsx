import {
  Landmark,
  Home,
  Shield,
  TrendingUp,
  Check,
  ArrowRight,
  CreditCard,
  Building2,
  Zap,
} from 'lucide-react';

export default function CoreServices() {
  const secondaryServices = [
    {
      id: 'immobilienwert',
      title: 'Immobilienwert & Verkauf',
      subtitle: 'Wertermittlung & Maklerservice',
      icon: Home,
      description:
        'Fundierte Einschätzung Ihres Immobilienwerts in Meckenheim, Bonn und dem Rhein-Sieg-Kreis sowie auf Wunsch persönliche Begleitung beim Verkauf.',
      ctaText: 'Immobilienwert anfragen',
      ctaHref: '#wertrechner',
    },
    {
      id: 'privatkredit-card',
      title: 'Privatkredit & Umschuldung',
      subtitle: 'Über 20 Partnerbanken im Vergleich',
      icon: CreditCard,
      description:
        'Ratenkredite von 1.000 € bis 80.000 € für Umschuldung, Auto oder Modernisierung – mit Schufa-neutraler Konditionsanfrage und Auszahlung oft binnen 24 bis 48 Stunden.',
      ctaText: 'Privatkredit berechnen',
      ctaHref: '#privatkredit',
    },
    {
      id: 'firmenkredit-card',
      title: 'Firmenkredit & Gewerbe',
      subtitle: 'Für Selbstständige & Mittelstand',
      icon: Building2,
      description:
        'Investitions-, Betriebsmittel- und Gewerbeimmobilien-Finanzierungen sowie KfW-Förderdarlehen mit persönlicher Aufbereitung Ihrer Unterlagen.',
      ctaText: 'Firmenkredit anfragen',
      ctaHref: '#unternehmensfinanzierung',
    },
    {
      id: 'strom-gas-card',
      title: 'Strom & Gas',
      subtitle: 'Tarifcheck & Wechselservice',
      icon: Zap,
      description:
        'Kostenloser Vergleich für Privat- und Gewerbekunden: Je nach Tarif und Verbrauch lassen sich oft bis zu 500 € pro Jahr sparen – inklusive Wechselservice.',
      ctaText: 'Tarife prüfen',
      ctaHref: '#strom-gas',
    },
    {
      id: 'absicherung',
      title: 'Absicherung rund um die Immobilie',
      subtitle: 'Wohngebäude, Risiko-LV & Schutz',
      icon: Shield,
      description:
        'Passender Schutz für Immobilie, Darlehen und Familie – sinnvoll abgestimmt auf Ihre Finanzierung, ohne überflüssige Verträge.',
      ctaText: 'Im Gespräch klären',
      ctaHref: '#kontakt',
    },
    {
      id: 'vermoegen',
      title: 'Geldanlage & Rücklagenaufbau',
      subtitle: 'Langfristige Planung',
      icon: TrendingUp,
      description:
        'Strukturierter Aufbau von Eigenkapital, Instandhaltungsrücklagen oder langfristigem Vermögen – verständlich erklärt und auf Ihre Ziele abgestimmt.',
      ctaText: 'Gespräch vereinbaren',
      ctaHref: '#kontakt',
    },
  ];

  return (
    <section
      id="leistungen"
      className="py-16 lg:py-20 bg-white border-b border-gray-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 space-y-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Leistungsübersicht
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E2229] tracking-tight">
            Schwerpunkt Baufinanzierung – und alles, was sinnvoll dazugehört
          </h2>
          <p className="text-base text-[#4A505C] leading-relaxed">
            Mein Fokus liegt klar auf Ihrer Baufinanzierung. Darüber hinaus unterstütze ich Sie in angrenzenden Finanz- und Immobilienthemen aus einer Hand.
          </p>
        </div>

        {/* Hauptleistung: Baufinanzierung visuell klar hervorgehoben */}
        <div className="mb-8 rounded-2xl p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-[#1E2229] to-[#262b35] text-white border border-[#c4a323]/60 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#c4a323] text-[#1E2229] flex items-center justify-center shrink-0">
                  <Landmark className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#e2c248] block">
                    Hauptleistung · Erlaubnis nach § 34i GewO
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    Baufinanzierung &amp; Anschlussfinanzierung
                  </h3>
                </div>
              </div>

              <p className="text-base text-gray-200 leading-relaxed max-w-2xl">
                Ob Hauskauf, Eigentumswohnung, Neubau, Modernisierung oder Anschlussfinanzierung: Ich vergleiche für Sie unabhängig über 400 Darlehensgeber inklusive KfW-Förderprogrammen – und suche auch dann nach tragfähigen Lösungen, wenn Ihre Hausbank bereits abgelehnt hat.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  'Über 400 Darlehensgeber bundesweit & regional im Vergleich',
                  'Kauf, Neubau, Modernisierung & Forward-Darlehen',
                  'Einbindung von KfW- & Landesfördermitteln',
                  'Persönliche Begleitung bis zum Notartermin und zur Auszahlung',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-gray-100"
                  >
                    <Check className="w-4 h-4 text-[#e2c248] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href="#zinsrechner"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md text-center"
              >
                <span>Baufinanzierung berechnen</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#kontakt"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-xl font-semibold text-sm text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors text-center"
              >
                <span>Erstgespräch vereinbaren</span>
              </a>
            </div>
          </div>
        </div>

        {/* Weitere Leistungen: kompakt, ruhig, ohne Badge-Inflation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {secondaryServices.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                className="rounded-2xl p-6 bg-[#F8F9FA] border border-gray-200 hover:border-[#c4a323]/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1E2229] text-[#c4a323] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[#5a6270] block truncate">
                        {srv.subtitle}
                      </span>
                      <h3 className="text-lg font-bold text-[#1E2229] leading-snug">
                        {srv.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#374151] leading-relaxed mb-5">
                    {srv.description}
                  </p>
                </div>

                <a
                  href={srv.ctaHref}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E2229] hover:text-[#9c8016] transition-colors pt-3 border-t border-gray-200/80 min-h-[40px]"
                >
                  <span>{srv.ctaText}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
