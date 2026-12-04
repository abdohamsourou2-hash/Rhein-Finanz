import { useState, useMemo, FormEvent } from 'react';
import {
  ArrowRight,
  Clock,
  CheckCircle2,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { submitLeadForm } from '../utils/formSubmit';
import { SITE_CONFIG } from '../config/siteConfig';
import { ActiveModal } from '../types';

interface MortgageCalculatorProps {
  onOpenModal?: (modal: ActiveModal) => void;
}

export default function MortgageCalculator({ onOpenModal }: MortgageCalculatorProps) {
  const [purchasePrice, setPurchasePrice] = useState<number>(350000);
  const [equity, setEquity] = useState<number>(50000);
  const [repaymentRate, setRepaymentRate] = useState<number>(2.0); // 2% Tilgung
  const [interestPeriod, setInterestPeriod] = useState<number>(10); // 10 Jahre

  // Indicative market interest rates for Rhein-Sieg / NRW
  const interestRate = useMemo(() => {
    const loan = Math.max(10000, purchasePrice - equity);
    const ltv = loan / purchasePrice;

    let baseRate = interestPeriod === 10 ? 3.42 : 3.68;
    if (ltv <= 0.8) {
      baseRate -= 0.15;
    } else if (ltv > 0.95) {
      baseRate += 0.25;
    }
    return Number(baseRate.toFixed(2));
  }, [purchasePrice, equity, interestPeriod]);

  const loanAmount = Math.max(10000, purchasePrice - equity);

  // Calculate monthly annuity
  const monthlyRate = useMemo(() => {
    const annualAnnuity = (loanAmount * (interestRate + repaymentRate)) / 100;
    return Math.round(annualAnnuity / 12);
  }, [loanAmount, interestRate, repaymentRate]);

  // Indicative remaining balance after fixed interest period
  const remainingDebt = useMemo(() => {
    let balance = loanAmount;
    const monthlyPayment = monthlyRate;
    const monthlyInterestFactor = interestRate / 100 / 12;
    const months = interestPeriod * 12;

    for (let m = 0; m < months; m++) {
      const interest = balance * monthlyInterestFactor;
      const principal = monthlyPayment - interest;
      balance = Math.max(0, balance - principal);
    }
    return Math.round(balance);
  }, [loanAmount, monthlyRate, interestRate, interestPeriod]);

  return (
    <section
      id="zinsrechner"
      className="py-14 sm:py-18 lg:py-20 bg-white border-b border-gray-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Kostenloser Online-Zinscheck
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E2229] tracking-tight">
            Baufinanzierungsrechner
          </h2>
          <p className="text-[#374151] text-base sm:text-lg max-w-2xl mx-auto">
            Berechnen Sie in 30 Sekunden Ihre voraussichtliche Monatsrate und starten Sie eine unverbindliche, Schufa-neutrale Konditionsanfrage aus über 400 Darlehensgebern.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="max-w-5xl mx-auto bg-[#F8F9FA] rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Sliders and Inputs */}
            <div className="lg:col-span-7 p-5 sm:p-8 space-y-6 bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
              {/* Kaufpreis Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="kaufpreis-range"
                    className="text-sm font-bold text-[#1E2229]"
                  >
                    Kaufpreis / Gesamtkosten
                  </label>
                  <span className="text-base sm:text-lg font-black text-[#1E2229] whitespace-nowrap">
                    {purchasePrice.toLocaleString('de-DE')} €
                  </span>
                </div>
                <input
                  id="kaufpreis-range"
                  type="range"
                  min="100000"
                  max="1200000"
                  step="10000"
                  value={purchasePrice}
                  onChange={(e) => {
                    const nextPrice = Number(e.target.value);
                    setPurchasePrice(nextPrice);
                    if (equity > nextPrice * 0.6) {
                      setEquity(Math.round((nextPrice * 0.6) / 5000) * 5000);
                    }
                  }}
                  className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#c4a323]"
                />
                <div className="flex justify-between text-xs text-[#5a6270] font-medium">
                  <span>100.000 €</span>
                  <span>600.000 €</span>
                  <span>1.200.000 €</span>
                </div>
              </div>

              {/* Eigenkapital Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="eigenkapital-range"
                    className="text-sm font-bold text-[#1E2229]"
                  >
                    Vorhandenes Eigenkapital
                  </label>
                  <span className="text-base sm:text-lg font-black text-[#9c8016] whitespace-nowrap">
                    {equity.toLocaleString('de-DE')} €
                  </span>
                </div>
                <input
                  id="eigenkapital-range"
                  type="range"
                  min="0"
                  max={purchasePrice * 0.6}
                  step="5000"
                  value={equity}
                  onChange={(e) => setEquity(Number(e.target.value))}
                  className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#c4a323]"
                />
                <div className="flex justify-between text-xs text-[#5a6270] font-medium">
                  <span>0 € (je nach Bonität möglich)</span>
                  <span>{Math.round(purchasePrice * 0.6).toLocaleString('de-DE')} €</span>
                </div>
              </div>

              {/* Tilgungssatz Selection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1E2229]">
                    Anfängliche Tilgung p.a.
                  </span>
                  <span className="text-sm font-bold text-[#1E2229]">
                    {repaymentRate.toFixed(1)} %
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[1.5, 2.0, 2.5, 3.0].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setRepaymentRate(rate)}
                      className={`py-2.5 px-2 min-h-[44px] text-sm font-bold rounded-xl border transition-all cursor-pointer ${
                        repaymentRate === rate
                          ? 'border-[#c4a323] bg-[#c4a323]/15 text-[#1E2229] ring-1 ring-[#c4a323]'
                          : 'border-gray-200 bg-white text-[#374151] hover:border-gray-300'
                      }`}
                    >
                      {rate.toFixed(1)} %
                    </button>
                  ))}
                </div>
              </div>

              {/* Zinsbindung Selection */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#1E2229]">
                    Gewünschte Zinsbindung
                  </span>
                  <span className="text-sm font-bold text-[#1E2229]">
                    {interestPeriod} Jahre
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[10, 15].map((period) => (
                    <button
                      key={period}
                      type="button"
                      onClick={() => setInterestPeriod(period)}
                      className={`py-2.5 px-4 min-h-[44px] text-sm font-bold rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        interestPeriod === period
                          ? 'border-[#c4a323] bg-[#1E2229] text-white shadow-xs'
                          : 'border-gray-200 bg-white text-[#374151] hover:border-gray-300'
                      }`}
                    >
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{period} Jahre fest</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trust Info */}
              <div className="flex items-start gap-2.5 text-sm text-[#374151] bg-[#F8F9FA] p-3.5 rounded-xl border border-gray-200">
                <CheckCircle2 className="w-4 h-4 text-[#9c8016] shrink-0 mt-0.5" />
                <span>
                  Vergleich aus über 400 Darlehensgebern inklusive KfW-Fördermitteln.
                </span>
              </div>
            </div>

            {/* Right Column: Live Result Box */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#1E2229] text-white flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-gray-700 pb-3">
                  <span className="text-sm font-bold uppercase tracking-wider text-[#e2c248]">
                    Ihre Orientierungsrate
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded bg-[#c4a323]/20 text-[#e2c248] font-semibold">
                    Live-Berechnung
                  </span>
                </div>

                {/* Big Rate Display */}
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    ca. {monthlyRate.toLocaleString('de-DE')} €
                    <span className="text-sm font-medium text-gray-300 block mt-1">
                      monatliche Rate (Orientierungswert)
                    </span>
                  </div>
                </div>

                {/* Detailed Key Figures */}
                <div className="space-y-2.5 text-sm text-gray-200 border-t border-gray-700 pt-4">
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-300">Nettodarlehensbetrag:</span>
                    <span className="font-bold text-white">
                      {loanAmount.toLocaleString('de-DE')} €
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-300">Gebundener Sollzins p.a.:</span>
                    <span className="font-bold text-[#e2c248]">
                      ab {interestRate.toFixed(2).replace('.', ',')} %
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-300">Effektiver Jahreszins:</span>
                    <span className="font-bold text-white">
                      ab {(interestRate + 0.05).toFixed(2).replace('.', ',')} %
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-300">Restschuld nach {interestPeriod} Jahren:</span>
                    <span className="font-bold text-white">
                      ca. {remainingDebt.toLocaleString('de-DE')} €
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <a
                  href="#baufi-anfrage"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 min-h-[48px] rounded-xl font-bold text-sm sm:text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md text-center"
                >
                  <span>Echte Konditionen anfragen</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={`https://wa.me/4922258305776?text=${encodeURIComponent(
                    `Hallo Herr Hussein, ich habe im Baufinanzierungsrechner folgende Eckdaten berechnet:\n- Kaufpreis: ${purchasePrice.toLocaleString('de-DE')} €\n- Eigenkapital: ${equity.toLocaleString('de-DE')} €\n- Darlehen: ${loanAmount.toLocaleString('de-DE')} €\n- Orientierungsrate: ca. ${monthlyRate.toLocaleString('de-DE')} €/Monat\nBitte prüfen Sie dieses Vorhaben unverbindlich für mich.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[46px] rounded-xl font-semibold text-sm text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-colors text-center"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Per WhatsApp besprechen</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Orientierungshinweis & PAngV-Beispiel (mind. 14px, abgestimmt auf 300.000 € Startwert) */}
        <div className="max-w-5xl mx-auto mt-5 space-y-4">
          <p className="text-sm sm:text-base font-medium text-[#1E2229] text-center bg-[#FAF6E8] border border-[#E6D69C] rounded-xl px-4 py-3">
            Unverbindliche Orientierung in 30 Sekunden. Ihre echten Konditionen berechne ich Ihnen nach Prüfung Ihrer Unterlagen.
          </p>

          <div className="p-4 sm:p-5 rounded-xl bg-[#F8F9FA] border border-gray-200 text-sm text-[#374151] leading-relaxed">
            <strong className="text-[#1E2229] block font-bold mb-1">
              Repräsentatives Beispiel gemäß § 17 Abs. 4 PAngV (entsprechend der Standardeinstellung oben mit 350.000 € Kaufpreis und 50.000 € Eigenkapital):
            </strong>
            Nettodarlehensbetrag: 300.000 €, Sollzinsbindung: 10 Jahre, gebundener Sollzinssatz: 3,42 % p.a., effektiver Jahreszins: 3,47 % p.a., anfängliche Tilgung: 2,00 % p.a., 120 monatliche Raten à 1.355,00 €, zu zahlender Gesamtbetrag nach 10 Jahren: 162.600,00 €, kalkulatorische Restschuld nach 10 Jahren: ca. 228.580 €. Wenn Sie die Regler oben verändern, zeigt der Rechner eine unverbindliche Modellrechnung auf Basis Ihrer Eingaben. Darlehensvermittler: {SITE_CONFIG.companyName}, Inh. {SITE_CONFIG.ownerName}, {SITE_CONFIG.fullAddress}. Bonität und grundbuchliche Besicherung vorausgesetzt.
          </div>
        </div>

        {/* Lead Collection Form directly underneath */}
        <div id="baufi-anfrage" className="max-w-5xl mx-auto mt-10 scroll-mt-24">
          <BaufiLeadForm
            purchasePrice={purchasePrice}
            equity={equity}
            monthlyRate={monthlyRate}
            loanAmount={loanAmount}
            interestRate={interestRate}
            interestPeriod={interestPeriod}
            onOpenModal={onOpenModal}
          />
        </div>
      </div>
    </section>
  );
}

interface BaufiLeadFormProps {
  purchasePrice: number;
  equity: number;
  monthlyRate: number;
  loanAmount: number;
  interestRate: number;
  interestPeriod: number;
  onOpenModal?: (modal: ActiveModal) => void;
}

function BaufiLeadForm({
  purchasePrice,
  equity,
  monthlyRate,
  loanAmount,
  interestRate,
  interestPeriod,
  onOpenModal,
}: BaufiLeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [purpose, setPurpose] = useState('Kauf Immobilie (Eigennutzung)');
  const [preferredContact, setPreferredContact] = useState<
    'Telefon' | 'WhatsApp' | 'E-Mail'
  >('Telefon');
  const [note, setNote] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) return;
    if (!privacyAccepted) {
      setSubmitError('Bitte stimmen Sie den Datenschutzhinweisen zu.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);
    const result = await submitLeadForm({
      _subject: `Neue Finanzierungsanfrage von ${name} (Rhein-Finanz)`,
      _replyto: email,
      Vorhaben: purpose,
      Kaufpreis: `${purchasePrice.toLocaleString('de-DE')} €`,
      Eigenkapital: `${equity.toLocaleString('de-DE')} €`,
      Darlehensbetrag: `${loanAmount.toLocaleString('de-DE')} €`,
      Berechnete_Monatsrate: `ca. ${monthlyRate.toLocaleString('de-DE')} €`,
      Zinssatz: `${interestRate.toLocaleString('de-DE')} %`,
      Zinsbindung: `${interestPeriod} Jahre`,
      Name: name,
      Telefon: phone,
      Email: email,
      Bevorzugter_Kontakt: preferredContact,
      Anmerkung: note || 'Keine Angabe',
    });

    setIsSubmitting(false);
    if (result.ok) {
      setIsSubmitted(true);
    } else {
      setSubmitError(result.message || 'Fehler bei der Übermittlung.');
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-2xl border-2 border-[#c4a323] p-8 text-center space-y-4 shadow-lg">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-black text-[#1E2229]">
          Vielen Dank, {name}!
        </h3>
        <p className="text-[#374151] max-w-lg mx-auto text-base leading-relaxed">
          Ihre Finanzierungsanfrage (Kaufpreis {purchasePrice.toLocaleString('de-DE')} €, Darlehen {loanAmount.toLocaleString('de-DE')} €) ist bei {SITE_CONFIG.ownerName} eingegangen. Ich melde mich schnellstmöglich persönlich per <strong>{preferredContact}</strong> bei Ihnen.
        </p>

        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.phoneLandlineHref}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#1E2229] hover:bg-black text-white font-semibold text-sm"
          >
            <Phone className="w-4 h-4 text-[#c4a323]" />
            <span>{SITE_CONFIG.phoneLandlineDisplay} anrufen</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
      {/* Header Bar */}
      <div className="bg-[#1E2229] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-[#e2c248] block">
            Schufa-neutrale Konditionsanfrage
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
            Persönliches Finanzierungsangebot anfordern
          </h3>
          <p className="text-sm text-gray-300 mt-1">
            Ich prüfe Ihre Eckdaten persönlich und vergleiche passende Angebote aus über 400 Darlehensgebern.
          </p>
        </div>

        {/* Dynamic Summary Chip */}
        <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 shrink-0 text-left sm:text-right">
          <span className="text-xs uppercase tracking-wider text-gray-300 block font-medium">
            Orientierungsrate
          </span>
          <span className="text-xl font-black text-[#e2c248]">
            ca. {monthlyRate.toLocaleString('de-DE')} €
          </span>
          <span className="text-xs text-gray-200 block">
            Darlehen: {loanAmount.toLocaleString('de-DE')} €
          </span>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="baufi-purpose"
              className="text-sm font-semibold text-[#1E2229] block"
            >
              Ihr Vorhaben
            </label>
            <select
              id="baufi-purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white focus:ring-2 focus:ring-[#c4a323] focus:border-transparent text-base sm:text-sm font-medium text-[#1E2229]"
            >
              <option value="Kauf Immobilie (Eigennutzung)">Kauf (Eigennutzung)</option>
              <option value="Kauf Immobilie (Kapitalanlage)">Kauf (Kapitalanlage)</option>
              <option value="Neubau / Grundstück">Neubau / Grundstück</option>
              <option value="Anschlussfinanzierung / Umschuldung">Anschlussfinanzierung</option>
              <option value="Modernisierung / Sanierung">Modernisierung / Sanierung</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="baufi-name"
              className="text-sm font-semibold text-[#1E2229] block"
            >
              Ihr Name *
            </label>
            <input
              id="baufi-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Vor- und Nachname"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white focus:ring-2 focus:ring-[#c4a323] focus:border-transparent text-base sm:text-sm text-[#1E2229]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="baufi-phone"
              className="text-sm font-semibold text-[#1E2229] block"
            >
              Telefonnummer *
            </label>
            <input
              id="baufi-phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="z. B. 0177 1234567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white focus:ring-2 focus:ring-[#c4a323] focus:border-transparent text-base sm:text-sm text-[#1E2229]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="baufi-email"
              className="text-sm font-semibold text-[#1E2229] block"
            >
              E-Mail-Adresse *
            </label>
            <input
              id="baufi-email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@beispiel.de"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white focus:ring-2 focus:ring-[#c4a323] focus:border-transparent text-base sm:text-sm text-[#1E2229]"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <span className="text-sm font-semibold text-[#1E2229] block">
              Bevorzugter Kontaktweg
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Telefon', 'WhatsApp', 'E-Mail'] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPreferredContact(method)}
                  className={`py-2.5 px-2 min-h-[46px] text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                    preferredContact === method
                      ? 'border-[#c4a323] bg-[#c4a323]/15 text-[#1E2229] ring-1 ring-[#c4a323]'
                      : 'border-gray-200 bg-white text-[#374151] hover:border-gray-300'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notiz */}
        <div className="space-y-1.5">
          <label
            htmlFor="baufi-note"
            className="text-sm font-semibold text-[#1E2229] block"
          >
            Kurzer Hinweis oder Wunschtermin (optional)
          </label>
          <textarea
            id="baufi-note"
            rows={2}
            placeholder="z. B. Besichtigungstermin steht bevor, Besonderheiten zum Objekt oder zur Beschäftigung"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-[#F8F9FA] focus:bg-white focus:ring-2 focus:ring-[#c4a323] focus:border-transparent text-base sm:text-sm text-[#1E2229]"
          />
        </div>

        {/* Einheitliche Datenschutz-Einwilligung */}
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={privacyAccepted}
            onChange={(e) => setPrivacyAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 rounded border-gray-300 text-[#c4a323] focus:ring-[#c4a323] shrink-0"
          />
          <span className="text-sm text-[#4A505C] leading-relaxed">
            Ich stimme zu, dass meine Angaben zur Bearbeitung dieser unverbindlichen Finanzierungsanfrage verarbeitet werden. Informationen finden Sie in der{' '}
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
            className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
          >
            {submitError}
          </div>
        )}

        {/* Submit & Uniform Microtext */}
        <div className="space-y-3 pt-2 border-t border-gray-100">
          <button
            type="submit"
            id="submit-baufi-lead"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md disabled:opacity-75 cursor-pointer"
          >
            <span>
              {isSubmitting
                ? 'Anfrage wird gesendet…'
                : 'Kostenloses Finanzierungsangebot anfordern'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <p className="text-sm text-[#4A505C]">
            Kostenlos und unverbindlich. Ich melde mich schnellstmöglich persönlich bei Ihnen.
          </p>
        </div>
      </form>
    </div>
  );
}
