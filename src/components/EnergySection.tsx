import { useState, FormEvent } from 'react';
import { submitLeadForm } from '../utils/formSubmit';
import { ActiveModal } from '../types';
import {
  Zap,
  Flame,
  Check,
  TrendingDown,
  ShieldCheck,
  ArrowRight,
  FileText,
  Clock,
} from 'lucide-react';

interface EnergySectionProps {
  onOpenModal?: (modal: ActiveModal) => void;
}

export default function EnergySection({ onOpenModal }: EnergySectionProps) {
  const [customerType, setCustomerType] = useState<'Privatkunde' | 'Gewerbekunde'>(
    'Privatkunde'
  );
  const [energyType, setEnergyType] = useState<'Strom' | 'Gas' | 'Strom & Gas'>(
    'Strom & Gas'
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    if (!privacyAccepted) {
      setSubmitError('Bitte stimmen Sie den Datenschutzhinweisen zu.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    const result = await submitLeadForm({
      _subject: `Neue Energie-Tarifprüfung (Strom/Gas): ${name} (${customerType})`,
      Kundenart: customerType,
      Energieart: energyType,
      Name: name,
      Telefon: phone,
      PLZ: postalCode || 'Nicht angegeben',
      Bisherige_Kosten_oder_Verbrauch: estimatedCost || 'Nicht angegeben',
      Datum: new Date().toLocaleString('de-DE'),
    });

    setIsSubmitting(false);
    if (result.ok) {
      setIsSubmitted(true);
    } else {
      setSubmitError(result.message || 'Fehler bei der Übermittlung.');
    }
  };

  const benefits = [
    {
      icon: TrendingDown,
      title: 'Bis zu 500 € pro Jahr sparen',
      desc: 'Je nach bisherigem Tarif und Verbrauch vergleichen wir geprüfte Anbieter für dauerhaft faire Konditionen.',
    },
    {
      icon: FileText,
      title: 'Kompletter Wechselservice',
      desc: 'Wir übernehmen die Kündigung beim bisherigen Anbieter und koordinieren den gesamten Wechsel.',
    },
    {
      icon: ShieldCheck,
      title: 'Unterbrechungsfreie Versorgung',
      desc: 'Ihre Belieferung mit Strom und Gas bleibt gesetzlich abgesichert zu jedem Zeitpunkt bestehen.',
    },
    {
      icon: Clock,
      title: 'Rechtzeitige Erinnerung',
      desc: 'Auf Wunsch erinnern wir Sie vor Ablauf Ihrer Preisgarantie an einen erneuten Tarifcheck.',
    },
  ];

  return (
    <section
      id="strom-gas"
      className="py-16 lg:py-20 bg-[#14171D] text-white border-b border-gray-800 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#e2c248]">
            Energievergleich &amp; Wechselservice
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white leading-tight">
            Strom- &amp; Gasverträge prüfen – je nach Tarif bis zu 500 € pro Jahr sparen
          </h2>

          <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Wir prüfen bestehende Tarife für <strong>Privathaushalte und Gewerbe</strong>, zeigen das konkrete Sparpotenzial transparent auf und übernehmen auf Wunsch den kompletten Wechsel – kostenlos für Sie.
          </p>
        </div>

        {/* 4 Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#c4a323]/20 border border-[#c4a323]/30 flex items-center justify-center text-[#e2c248]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quick Check Form */}
        <div className="bg-white text-[#1E2229] rounded-2xl p-5 sm:p-8 shadow-xl max-w-4xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-[#1E2229]">
              Strom- &amp; Gastarif unverbindlich prüfen lassen
            </h3>
            <p className="text-sm sm:text-base text-[#4A505C] mt-1">
              Hinterlassen Sie kurz Ihre Eckdaten – wir prüfen Ihr mögliches Sparpotenzial und zeigen Ihnen passende Alternativen.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-6 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>
              <h4 className="text-xl font-bold text-[#1E2229]">
                Anfrage erfolgreich erhalten!
              </h4>
              <p className="text-base text-[#374151] max-w-md mx-auto">
                Vielen Dank, <strong>{name}</strong>. Wir prüfen Ihre Angaben und melden uns schnellstmöglich persönlich bei Ihnen.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Selector: Privat vs. Gewerbe & Energieart */}
              <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center bg-[#F8F9FA] p-3 rounded-xl border border-gray-200">
                <div className="grid grid-cols-2 sm:flex items-center gap-2">
                  {(['Privatkunde', 'Gewerbekunde'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setCustomerType(t)}
                      className={`px-4 py-2 min-h-[42px] text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                        customerType === t
                          ? 'bg-[#1E2229] text-white'
                          : 'bg-white border border-gray-200 text-[#374151] hover:bg-gray-100'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 sm:flex items-center gap-2">
                  {(['Strom', 'Gas', 'Strom & Gas'] as const).map((eType) => (
                    <button
                      key={eType}
                      type="button"
                      onClick={() => setEnergyType(eType)}
                      className={`flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                        energyType === eType
                          ? 'bg-[#c4a323] text-[#1E2229]'
                          : 'bg-white border border-gray-200 text-[#374151] hover:bg-gray-100'
                      }`}
                    >
                      {eType === 'Strom' && <Zap className="w-4 h-4 shrink-0" />}
                      {eType === 'Gas' && <Flame className="w-4 h-4 shrink-0" />}
                      <span>{eType}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="energy-name"
                    className="text-sm font-semibold text-[#1E2229] block mb-1.5"
                  >
                    Ihr Name *
                  </label>
                  <input
                    id="energy-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Vor- und Nachname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="energy-phone"
                    className="text-sm font-semibold text-[#1E2229] block mb-1.5"
                  >
                    Telefonnummer *
                  </label>
                  <input
                    id="energy-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="z. B. 0177 1234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="energy-plz"
                    className="text-sm font-semibold text-[#1E2229] block mb-1.5"
                  >
                    Postleitzahl (optional)
                  </label>
                  <input
                    id="energy-plz"
                    type="text"
                    placeholder="z. B. 53340 Meckenheim"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="energy-cost"
                    className="text-sm font-semibold text-[#1E2229] block mb-1.5"
                  >
                    Abschlag oder Jahresverbrauch (optional)
                  </label>
                  <input
                    id="energy-cost"
                    type="text"
                    placeholder="z. B. 120 € / Monat oder 3.500 kWh"
                    value={estimatedCost}
                    onChange={(e) => setEstimatedCost(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                  />
                </div>
              </div>

              {/* Einheitliche Datenschutz-Checkbox */}
              <label className="flex items-start gap-3 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-gray-300 text-[#c4a323] focus:ring-[#c4a323] shrink-0"
                />
                <span className="text-sm text-[#4A505C] leading-relaxed">
                  Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Tarifprüfung verarbeitet werden. Informationen finden Sie in der{' '}
                  {onOpenModal ? (
                    <button
                      type="button"
                      onClick={() => onOpenModal('datenschutz')}
                      className="text-[#9c8016] font-semibold underline hover:text-[#1E2229] cursor-pointer"
                    >
                      Datenschutzerklärung
                    </button>
                  ) : (
                    <span className="font-semibold text-[#1E2229]">Datenschutzerklärung</span>
                  )}
                  . *
                </span>
              </label>

              {submitError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                id="submit-energy-check-btn"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md cursor-pointer disabled:opacity-75"
              >
                <span>
                  {isSubmitting
                    ? 'Anfrage wird gesendet…'
                    : 'Kostenfreie Tarifprüfung anfordern'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <p className="text-sm text-[#4A505C] text-center">
                Kostenlos und unverbindlich. Ich melde mich schnellstmöglich persönlich bei Ihnen.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
