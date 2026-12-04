import { useState, useMemo, FormEvent } from 'react';
import { submitLeadForm } from '../utils/formSubmit';
import { SITE_CONFIG } from '../config/siteConfig';
import { ActiveModal } from '../types';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowRight,
  Info,
  Car,
  Home,
  RefreshCw,
  ShoppingBag,
  Phone,
  MessageSquare,
} from 'lucide-react';

interface PersonalLoanSectionProps {
  onOpenModal?: (modal: ActiveModal) => void;
}

export default function PersonalLoanSection({
  onOpenModal,
}: PersonalLoanSectionProps) {
  const [loanAmount, setLoanAmount] = useState<number>(15000);
  const [durationMonths, setDurationMonths] = useState<number>(48);
  const [purpose, setPurpose] = useState<string>('Freie Verwendung');
  const [employmentStatus, setEmploymentStatus] = useState<string>(
    'Angestellte(r) unbefristet'
  );

  const effectiveRate = useMemo(() => {
    let rate = 6.49;
    if (purpose === 'Umschuldung') {
      rate -= 0.6;
    } else if (purpose === 'Autokauf') {
      rate -= 0.3;
    } else if (purpose === 'Modernisierung') {
      rate -= 0.4;
    }

    if (durationMonths <= 36) {
      rate -= 0.2;
    } else if (durationMonths >= 84) {
      rate += 0.4;
    }
    return Math.max(3.99, Number(rate.toFixed(2)));
  }, [purpose, durationMonths]);

  const { monthlyRate, totalInterest, totalRepayment } = useMemo(() => {
    const monthlyRateDec = effectiveRate / 100 / 12;
    const factor = Math.pow(1 + monthlyRateDec, durationMonths);
    const monthly = (loanAmount * (monthlyRateDec * factor)) / (factor - 1);
    const roundedMonthly = Math.round(monthly * 100) / 100;
    const total = Math.round(roundedMonthly * durationMonths * 100) / 100;
    const interest = Math.round((total - loanAmount) * 100) / 100;

    return {
      monthlyRate: roundedMonthly,
      totalInterest: Math.max(0, interest),
      totalRepayment: total,
    };
  }, [loanAmount, durationMonths, effectiveRate]);

  // Lead Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [netIncome, setNetIncome] = useState('2.500 - 3.500 €');
  const [preferredContact, setPreferredContact] = useState<
    'Telefon' | 'WhatsApp' | 'E-Mail'
  >('Telefon');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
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
      _subject: `Neue Privatkredit-Anfrage von ${name} über ${loanAmount.toLocaleString('de-DE')} € (Rhein-Finanz)`,
      _replyto: email,
      Kreditsumme: `${loanAmount.toLocaleString('de-DE')} €`,
      Laufzeit: `${durationMonths} Monate (${(durationMonths / 12).toFixed(1)} Jahre)`,
      Verwendungszweck: purpose,
      Beschaeftigungsstatus: employmentStatus,
      Monatliches_Nettoeinkommen: netIncome,
      Berechnete_Wunschrate: `${monthlyRate.toLocaleString('de-DE', {
        minimumFractionDigits: 2,
      })} € / Monat`,
      Indikativer_Zinssatz: `${effectiveRate.toLocaleString('de-DE')} % eff. Jahreszins`,
      Gesamtrückzahlung: `${totalRepayment.toLocaleString('de-DE', {
        minimumFractionDigits: 2,
      })} €`,
      Gesamtzinsen: `${totalInterest.toLocaleString('de-DE', {
        minimumFractionDigits: 2,
      })} €`,
      Name: name,
      Telefon: phone,
      Email: email,
      Bevorzugter_Kontakt: preferredContact,
    });

    setIsSubmitting(false);
    if (result.ok) {
      setIsSubmitted(true);
    } else {
      setSubmitError(result.message || 'Fehler bei der Übermittlung.');
    }
  };

  return (
    <section
      id="privatkredit"
      className="py-16 lg:py-20 bg-white border-b border-gray-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Ratenkredit &amp; Umschuldung
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E2229] tracking-tight">
            Privatkredit &amp; Umschuldung
          </h2>

          <p className="text-base sm:text-lg text-[#374151] leading-relaxed">
            Ob Umschuldung bestehender Kredite, Autokauf oder freie Verwendung: Für Privatkredite vergleiche ich gezielt über <strong>20 Partnerbanken</strong> – kostenfrei und mit Schufa-neutraler Konditionsanfrage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm font-medium text-[#374151]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#9c8016] shrink-0" />
              Schufa-neutrale Konditionsanfrage
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#9c8016] shrink-0" />
              Auszahlung oft in 24 bis 48 Stunden
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#9c8016] shrink-0" />
              Feste, planbare Monatsrate
            </span>
          </div>
        </div>

        {/* 2-Column Calculator & Lead Form */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Sliders & Calculation */}
            <div className="lg:col-span-7 p-5 sm:p-8 space-y-7 bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-[#9c8016]">
                  Schritt 1 · Orientierung berechnen
                </span>
                <h3 className="text-xl font-black text-[#1E2229] mt-0.5">
                  Privatkredit-Rechner
                </h3>
              </div>

              {/* Slider 1: Loan Amount */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="pk-amount"
                    className="text-sm font-bold text-[#1E2229]"
                  >
                    Wunschbetrag
                  </label>
                  <span className="text-lg font-black text-[#1E2229] whitespace-nowrap">
                    {loanAmount.toLocaleString('de-DE')} €
                  </span>
                </div>

                <input
                  id="pk-amount"
                  type="range"
                  min="1000"
                  max="80000"
                  step="500"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#c4a323]"
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  {[5000, 10000, 15000, 25000, 50000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setLoanAmount(amt)}
                      className={`text-sm px-3 py-1.5 min-h-[38px] rounded-lg border transition-all cursor-pointer font-medium ${
                        loanAmount === amt
                          ? 'border-[#c4a323] bg-[#c4a323]/18 text-[#1E2229] font-bold'
                          : 'border-gray-200 text-[#374151] hover:border-gray-300 bg-white'
                      }`}
                    >
                      {amt.toLocaleString('de-DE')} €
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider 2: Duration */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="pk-duration"
                    className="text-sm font-bold text-[#1E2229]"
                  >
                    Laufzeit
                  </label>
                  <span className="text-lg font-black text-[#1E2229] whitespace-nowrap">
                    {durationMonths} Monate
                  </span>
                </div>

                <input
                  id="pk-duration"
                  type="range"
                  min="12"
                  max="120"
                  step="12"
                  value={durationMonths}
                  onChange={(e) => setDurationMonths(Number(e.target.value))}
                  className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#c4a323]"
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  {[24, 36, 48, 60, 84, 120].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationMonths(m)}
                      className={`text-sm px-3 py-1.5 min-h-[38px] rounded-lg border transition-all cursor-pointer font-medium ${
                        durationMonths === m
                          ? 'border-[#c4a323] bg-[#c4a323]/18 text-[#1E2229] font-bold'
                          : 'border-gray-200 text-[#374151] hover:border-gray-300 bg-white'
                      }`}
                    >
                      {m} Mon.
                    </button>
                  ))}
                </div>
              </div>

              {/* Purpose Selector */}
              <div className="space-y-2">
                <span className="text-sm font-bold text-[#1E2229] block">
                  Verwendungszweck
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { label: 'Freie Verwendung', icon: ShoppingBag },
                    { label: 'Umschuldung', icon: RefreshCw },
                    { label: 'Autokauf', icon: Car },
                    { label: 'Modernisierung', icon: Home },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = purpose === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setPurpose(item.label)}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between min-h-[76px] transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#c4a323] bg-[#c4a323]/15 text-[#1E2229] ring-1 ring-[#c4a323] font-bold'
                            : 'border-gray-200 bg-white text-[#374151] hover:border-gray-300'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 ${
                            isSelected ? 'text-[#9c8016]' : 'text-gray-400'
                          }`}
                        />
                        <span className="text-sm leading-tight">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Output Card */}
              <div className="bg-[#1E2229] text-white rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/15 pb-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gray-300 font-semibold block">
                      Orientierungsrate
                    </span>
                    <div className="text-3xl font-black text-[#e2c248] tracking-tight">
                      ca.{' '}
                      {monthlyRate.toLocaleString('de-DE', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{' '}
                      €
                      <span className="text-sm text-gray-300 font-normal ml-1">
                        / Monat
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xs text-gray-300 block">
                      Indikativer Effektivzins
                    </span>
                    <span className="text-base font-bold text-white">
                      ab {effectiveRate.toLocaleString('de-DE')} % p.a.*
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <span className="text-gray-300 block text-xs">
                      Nettokreditbetrag
                    </span>
                    <strong className="text-white">
                      {loanAmount.toLocaleString('de-DE')} €
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-300 block text-xs">
                      Zinskosten (ca.)
                    </span>
                    <strong className="text-white">
                      {totalInterest.toLocaleString('de-DE', {
                        minimumFractionDigits: 2,
                      })}{' '}
                      €
                    </strong>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-gray-300 block text-xs">
                      Gesamtbetrag (ca.)
                    </span>
                    <strong className="text-white">
                      {totalRepayment.toLocaleString('de-DE', {
                        minimumFractionDigits: 2,
                      })}{' '}
                      €
                    </strong>
                  </div>
                </div>
              </div>

              {/* PAngV 2/3-Beispiel in mindestens 14px mit hohem Kontrast */}
              <div className="p-4 rounded-xl bg-[#F8F9FA] border border-gray-200 text-sm text-[#374151] leading-relaxed space-y-2">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#9c8016] shrink-0 mt-1" />
                  <span>
                    <strong>Modellrechnung oben:</strong> {loanAmount.toLocaleString('de-DE')} € Nettodarlehensbetrag, {durationMonths} Raten à ca. {monthlyRate.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €, Gesamtbetrag ca. {totalRepayment.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €.
                  </span>
                </div>
                <p>
                  <strong className="text-[#1E2229]">
                    Repräsentatives 2/3-Beispiel gemäß § 17 Abs. 4 PAngV:
                  </strong>{' '}
                  Bei einem Nettodarlehensbetrag von 10.000 € und 60 Monaten Laufzeit erhalten mindestens zwei Drittel der Kunden voraussichtlich einen effektiven Jahreszins von 6,99 % p.a. (gebundener Sollzinssatz: 6,77 % p.a.), 60 monatliche Raten à 196,87 €, Gesamtbetrag: 11.812,20 €. Darlehensvermittler: {SITE_CONFIG.companyName}, Inh. {SITE_CONFIG.ownerName}, {SITE_CONFIG.fullAddress}. Bonität vorausgesetzt.
                </p>
              </div>
            </div>

            {/* RIGHT: Lead Form */}
            <div className="lg:col-span-5 p-5 sm:p-8 bg-[#F8F9FA] flex flex-col justify-between">
              {isSubmitted ? (
                <div className="my-auto py-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black text-[#1E2229]">
                    Anfrage erfolgreich gesendet!
                  </h4>
                  <p className="text-base text-[#374151] leading-relaxed">
                    Vielen Dank, <strong>{name}</strong>. Ihre unverbindliche Konditionsanfrage über{' '}
                    <strong>{loanAmount.toLocaleString('de-DE')} €</strong> ist eingegangen. Ich melde mich schnellstmöglich persönlich per <strong>{preferredContact}</strong> bei Ihnen.
                  </p>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <a
                      href={SITE_CONFIG.phoneLandlineHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#1E2229] hover:bg-black text-white font-semibold text-sm"
                    >
                      <Phone className="w-4 h-4 text-[#c4a323]" />
                      <span>{SITE_CONFIG.phoneLandlineDisplay} anrufen</span>
                    </a>
                    <a
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      <span>Per WhatsApp schreiben</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider font-bold text-[#9c8016]">
                      Schritt 2 · Konditionsanfrage
                    </span>
                    <h3 className="text-xl font-black text-[#1E2229] mt-0.5">
                      Unverbindliches Angebot anfordern
                    </h3>
                    <p className="text-sm text-[#4A505C] mt-1">
                      Schufa-neutrale Konditionsanfrage über 20+ Partnerbanken.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="pk-status"
                      className="text-sm font-semibold text-[#1E2229] block"
                    >
                      Beschäftigungsverhältnis *
                    </label>
                    <select
                      id="pk-status"
                      value={employmentStatus}
                      onChange={(e) => setEmploymentStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#c4a323] text-base sm:text-sm text-[#1E2229]"
                    >
                      <option value="Angestellte(r) unbefristet">Angestellte(r), unbefristet</option>
                      <option value="Beamter / Beamtin">Beamter / Beamtin</option>
                      <option value="Selbstständig / Freiberufler">Selbstständig / Freiberufler</option>
                      <option value="Rentner / Pensionär">Rentner / Pensionär</option>
                      <option value="Befristet / Probezeit">Befristet / Probezeit</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="pk-income"
                      className="text-sm font-semibold text-[#1E2229] block"
                    >
                      Monatliches Nettoeinkommen (ca.) *
                    </label>
                    <select
                      id="pk-income"
                      value={netIncome}
                      onChange={(e) => setNetIncome(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#c4a323] text-base sm:text-sm text-[#1E2229]"
                    >
                      <option value="Unter 1.500 €">Unter 1.500 €</option>
                      <option value="1.500 - 2.500 €">1.500 € bis 2.500 €</option>
                      <option value="2.500 - 3.500 €">2.500 € bis 3.500 €</option>
                      <option value="3.500 - 5.000 €">3.500 € bis 5.000 €</option>
                      <option value="Über 5.000 €">Über 5.000 €</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="pk-name"
                      className="text-sm font-semibold text-[#1E2229] block"
                    >
                      Ihr Name *
                    </label>
                    <input
                      id="pk-name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Vor- und Nachname"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#c4a323] text-base sm:text-sm text-[#1E2229]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="pk-phone"
                        className="text-sm font-semibold text-[#1E2229] block"
                      >
                        Telefonnummer *
                      </label>
                      <input
                        id="pk-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="0177 1234567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#c4a323] text-base sm:text-sm text-[#1E2229]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="pk-email"
                        className="text-sm font-semibold text-[#1E2229] block"
                      >
                        E-Mail-Adresse *
                      </label>
                      <input
                        id="pk-email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="name@beispiel.de"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[46px] rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-[#c4a323] text-base sm:text-sm text-[#1E2229]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-sm font-semibold text-[#1E2229] block">
                      Bevorzugter Kontaktweg
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Telefon', 'WhatsApp', 'E-Mail'] as const).map(
                        (method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPreferredContact(method)}
                            className={`py-2 px-2 min-h-[44px] text-sm font-semibold rounded-xl border transition-all cursor-pointer ${
                              preferredContact === method
                                ? 'border-[#c4a323] bg-[#c4a323]/20 text-[#1E2229] ring-1 ring-[#c4a323]'
                                : 'border-gray-200 bg-white text-[#374151] hover:border-gray-300'
                            }`}
                          >
                            {method}
                          </button>
                        )
                      )}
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
                      Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Kreditanfrage verarbeitet werden. Informationen finden Sie in der{' '}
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
                    id="submit-privatkredit-lead"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md disabled:opacity-75 cursor-pointer"
                  >
                    <span>
                      {isSubmitting
                        ? 'Anfrage wird gesendet…'
                        : 'Kostenloses Kreditangebot anfordern'}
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

        {/* Kompakte Einsatzbereiche */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-gray-200 space-y-2.5">
            <div className="w-10 h-10 rounded-lg bg-[#1E2229] text-[#c4a323] flex items-center justify-center">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#1E2229]">
              Umschuldung &amp; Raten zusammenfassen
            </h3>
            <p className="text-sm text-[#374151] leading-relaxed">
              Bestehende Ratenkredite oder teure Dispokredite lassen sich häufig in eine einzige, übersichtliche Monatsrate zusammenführen – oft mit spürbar geringerer Belastung.
            </p>
          </div>

          <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-gray-200 space-y-2.5">
            <div className="w-10 h-10 rounded-lg bg-[#1E2229] text-[#c4a323] flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#1E2229]">
              Autokredit für Barzahler
            </h3>
            <p className="text-sm text-[#374151] leading-relaxed">
              Mit einem zweckgebundenen Autokredit treten Sie beim Händler als Barzahler auf und können in vielen Fällen bessere Kaufkonditionen verhandeln.
            </p>
          </div>

          <div className="bg-[#F8F9FA] p-6 rounded-2xl border border-gray-200 space-y-2.5">
            <div className="w-10 h-10 rounded-lg bg-[#1E2229] text-[#c4a323] flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#1E2229]">
              Wohnkredit &amp; Modernisierung
            </h3>
            <p className="text-sm text-[#374151] leading-relaxed">
              Für Heizung, Photovoltaik oder Badsanierung ist ein Modernisierungskredit bis 50.000 € in der Regel ohne Grundbucheintrag und Notarkosten möglich.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
