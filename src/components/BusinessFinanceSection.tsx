import { useState, FormEvent } from 'react';
import { submitLeadForm } from '../utils/formSubmit';
import { ActiveModal } from '../types';
import {
  TrendingUp,
  Coins,
  Warehouse,
  FileCheck2,
  ArrowRight,
  Check,
} from 'lucide-react';

interface BusinessFinanceSectionProps {
  onOpenModal?: (modal: ActiveModal) => void;
}

export default function BusinessFinanceSection({
  onOpenModal,
}: BusinessFinanceSectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('100.000 €');
  const [purpose, setPurpose] = useState<
    | 'Investition & Maschinen'
    | 'Betriebsmittel & Liquidität'
    | 'Gewerbeimmobilie'
    | 'KfW-Förderung'
    | 'Umschuldung'
  >('Investition & Maschinen');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactPerson || !phone) return;
    if (!privacyAccepted) {
      setSubmitError('Bitte stimmen Sie den Datenschutzhinweisen zu.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    const result = await submitLeadForm({
      _subject: `Neue Anfrage Unternehmensfinanzierung: ${companyName || contactPerson} (${amount} für ${purpose})`,
      _replyto: email || undefined,
      Unternehmen: companyName || 'Nicht angegeben',
      Ansprechpartner: contactPerson,
      Telefon: phone,
      Email: email || 'Nicht angegeben',
      Finanzierungssumme: amount,
      Verwendungszweck: purpose,
      Datum: new Date().toLocaleString('de-DE'),
    });

    setIsSubmitting(false);
    if (result.ok) {
      setIsSubmitted(true);
    } else {
      setSubmitError(result.message || 'Fehler bei der Übermittlung.');
    }
  };

  const solutions = [
    {
      icon: TrendingUp,
      title: 'Investition & Wachstum',
      desc: 'Für Maschinen, Software, Fuhrpark oder Expansion – strukturiert nach Ihrem Cashflow.',
    },
    {
      icon: Coins,
      title: 'Betriebsmittel & Liquidität',
      desc: 'Planbare Kreditlinien für Wareneinkauf, Skonto und laufende Aufträge.',
    },
    {
      icon: Warehouse,
      title: 'Gewerbeimmobilien',
      desc: 'Kauf, Neubau oder Umbau von Büros, Hallen und gemischt genutzten Objekten.',
    },
    {
      icon: FileCheck2,
      title: 'KfW- & Förderkredite',
      desc: 'Prüfung staatlicher Förderprogramme mit zinsgünstigen Konditionen für den Mittelstand.',
    },
  ];

  return (
    <section
      id="unternehmensfinanzierung"
      className="py-16 lg:py-20 bg-[#F8F9FA] text-[#1E2229] border-b border-gray-200 scroll-mt-20"
    >
      <div id="firmenkredit" className="sr-only" />
      <div id="gewerbekredit" className="sr-only" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Geschäftskunden &amp; Mittelstand
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-[#1E2229]">
            Firmenkredit &amp; Unternehmensfinanzierung
          </h2>

          <p className="text-base sm:text-lg text-[#374151] max-w-2xl mx-auto leading-relaxed">
            Für Selbstständige, Gewerbetreibende und mittelständische Betriebe vergleiche ich über <strong>400 Banken und Spezialfinanzierer</strong> und bereite Ihre Unterlagen bankenkonform auf.
          </p>
        </div>

        {/* 4 Solution Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#1E2229] text-[#c4a323] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#1E2229]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#374151] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Consultation / Inquiry Box */}
        <div className="bg-[#1E2229] text-white rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left pitch */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#e2c248]">
                Unverbindliche Vorprüfung
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Kapitalbedarf unverbindlich anfragen
              </h3>
              <p className="text-base text-gray-200 leading-relaxed">
                Statt einzelner Banktermine mit ungewissem Ausgang schauen wir zuerst gemeinsam auf Ihre Zahlen, prüfen passende Darlehensgeber und strukturieren die Anfrage sauber.
              </p>

              <div className="space-y-2.5 pt-2 text-sm text-gray-200">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#e2c248] shrink-0" />
                  <span>Finanzierungsvolumen von 20.000 € bis über 5 Mio. €</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#e2c248] shrink-0" />
                  <span>Persönliche Aufbereitung Ihrer Unterlagen</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#e2c248] shrink-0" />
                  <span>Diskrete, Schufa-neutrale Vorprüfung</span>
                </div>
              </div>
            </div>

            {/* Right inquiry form */}
            <div className="lg:col-span-7 bg-white text-[#1E2229] rounded-2xl p-5 sm:p-8 shadow-lg">
              {isSubmitted ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <Check className="w-7 h-7 stroke-[3]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#1E2229]">
                    Anfrage erfolgreich übermittelt!
                  </h4>
                  <p className="text-base text-[#374151] max-w-md mx-auto leading-relaxed">
                    Vielen Dank, <strong>{contactPerson}</strong>. Ihre Anfrage ({amount} für {purpose}) ist eingegangen. Ich melde mich schnellstmöglich persönlich bei Ihnen.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="biz-purpose"
                      className="text-sm font-semibold text-[#1E2229] block"
                    >
                      Finanzierungszweck
                    </label>
                    <select
                      id="biz-purpose"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value as typeof purpose)}
                      className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 text-base sm:text-sm text-[#1E2229] bg-[#F8F9FA] focus:bg-white focus:ring-2 focus:ring-[#c4a323]"
                    >
                      <option value="Investition & Maschinen">Investition &amp; Maschinen</option>
                      <option value="Betriebsmittel & Liquidität">Betriebsmittel &amp; Liquidität</option>
                      <option value="Gewerbeimmobilie">Gewerbeimmobilie</option>
                      <option value="KfW-Förderung">KfW- &amp; Förderdarlehen</option>
                      <option value="Umschuldung">Umschuldung</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-sm font-semibold text-[#1E2229] block">
                      Gewünschter Finanzierungsbedarf
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['50.000 €', '100.000 €', '250.000 €', '500.000 €+'].map(
                        (vol) => (
                          <button
                            key={vol}
                            type="button"
                            onClick={() => setAmount(vol)}
                            className={`py-2.5 px-2 min-h-[44px] text-center text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                              amount === vol
                                ? 'border-[#c4a323] bg-[#c4a323]/20 text-[#1E2229] ring-1 ring-[#c4a323]'
                                : 'border-gray-200 bg-[#F8F9FA] text-[#374151] hover:bg-gray-100'
                            }`}
                          >
                            {vol}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="biz-company"
                        className="text-sm font-semibold text-[#1E2229] block"
                      >
                        Unternehmen (optional)
                      </label>
                      <input
                        id="biz-company"
                        type="text"
                        placeholder="Firmenname"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="biz-person"
                        className="text-sm font-semibold text-[#1E2229] block"
                      >
                        Ihr Name *
                      </label>
                      <input
                        id="biz-person"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Vor- und Nachname"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="biz-phone"
                        className="text-sm font-semibold text-[#1E2229] block"
                      >
                        Telefonnummer *
                      </label>
                      <input
                        id="biz-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="z. B. 02225 123456"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white text-base sm:text-sm text-[#1E2229] focus:ring-2 focus:ring-[#c4a323]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="biz-email"
                        className="text-sm font-semibold text-[#1E2229] block"
                      >
                        E-Mail-Adresse (optional)
                      </label>
                      <input
                        id="biz-email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@unternehmen.de"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                      Ich bin einverstanden, dass meine Angaben zur Bearbeitung dieser Anfrage verarbeitet werden. Informationen finden Sie in der{' '}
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
                    id="submit-business-finance-btn"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md cursor-pointer disabled:opacity-75"
                  >
                    <span>
                      {isSubmitting
                        ? 'Anfrage wird gesendet…'
                        : 'Kostenfreies Firmenkredit-Angebot anfordern'}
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
        </div>
      </div>
    </section>
  );
}
