import { useState, useMemo, FormEvent } from 'react';
import {
  Home,
  Building2,
  Building,
  ArrowRight,
  ArrowLeft,
  MapPin,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { submitLeadForm } from '../utils/formSubmit';
import { SITE_CONFIG } from '../config/siteConfig';
import { ActiveModal } from '../types';

interface ValueCalculatorProps {
  onOpenModal?: (modal: ActiveModal) => void;
}

export default function ValueCalculator({ onOpenModal }: ValueCalculatorProps) {
  const [step, setStep] = useState<1 | 2>(1);

  // Schritt 1: Objektdaten
  const [propertyType, setPropertyType] = useState('Einfamilienhaus');
  const [area, setArea] = useState('140');
  const [plotArea, setPlotArea] = useState('');
  const [buildYear, setBuildYear] = useState('2005');
  const [condition, setCondition] = useState('Gepflegt');
  const [location, setLocation] = useState('53340 Meckenheim');
  const [purpose, setPurpose] = useState('Verkauf geplant');
  const [timeline, setTimeline] = useState('In 3 bis 6 Monaten');

  // Schritt 2: Kontaktdaten (ohne Anrede, ohne Freitextfeld, nur ein Name-Feld)
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [emailVal, setEmailVal] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const calculatedEstimate = useMemo(() => {
    const numArea = Math.max(20, Math.min(1000, Number(area) || 120));

    let basePerSqm = 2500;
    if (propertyType === 'Eigentumswohnung') basePerSqm = 2250;
    if (propertyType === 'Mehrfamilienhaus') basePerSqm = 1850;
    if (propertyType === 'Doppel- / Reihenhaus') basePerSqm = 2450;
    if (propertyType === 'Einfamilienhaus') basePerSqm = 2800;

    let conditionFactor = 1.0;
    if (condition === 'Neuwertig / saniert') conditionFactor = 1.08;
    if (condition === 'Gepflegt') conditionFactor = 1.0;
    if (condition === 'Teilrenovierungsbedürftig') conditionFactor = 0.86;
    if (condition === 'Sanierungsbedürftig') conditionFactor = 0.72;

    const estimatedValue =
      Math.round((numArea * basePerSqm * conditionFactor) / 2500) * 2500;
    const lowerBound = Math.round((estimatedValue * 0.94) / 2500) * 2500;
    const upperBound = Math.round((estimatedValue * 1.06) / 2500) * 2500;

    return {
      lower: lowerBound.toLocaleString('de-DE'),
      upper: upperBound.toLocaleString('de-DE'),
      average: estimatedValue.toLocaleString('de-DE'),
    };
  }, [propertyType, area, condition]);

  const handleGoToStep2 = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setStep(2);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !emailVal.trim()) return;
    if (!privacyAccepted) {
      setSubmitError('Bitte stimmen Sie den Datenschutzhinweisen zu.');
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    const result = await submitLeadForm({
      _subject: `Neue Immobilien-Wertermittlung: ${fullName.trim()} (${propertyType})`,
      _replyto: emailVal.trim(),
      Name: fullName.trim(),
      Telefon: phone.trim(),
      Email: emailVal.trim(),
      Immobilienart: propertyType,
      Wohnflaeche: `${area} m²`,
      Grundstueck: plotArea ? `${plotArea} m²` : 'Keine Angabe',
      Baujahr: buildYear,
      Zustand: condition,
      Standort: location,
      Vorhaben: purpose,
      Zeitrahmen: timeline,
      Berechneter_Richtwert: `Ca. ${calculatedEstimate.lower} € bis ${calculatedEstimate.upper} € (Mittel: ${calculatedEstimate.average} €)`,
      Datum: new Date().toLocaleString('de-DE'),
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
      id="wertrechner"
      className="py-16 lg:py-20 bg-[#F8F9FA] border-b border-gray-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016]">
            Immobilienwertermittlung im Rheinland
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#1E2229] tracking-tight">
            Was ist Ihre Immobilie wert?
          </h2>
          <p className="text-[#374151] text-base sm:text-lg leading-relaxed">
            Erhalten Sie in zwei kurzen Schritten eine realistische Orientierungsspanne für Meckenheim, Bonn und den Rhein-Sieg-Kreis – ohne überhöhte Lockpreise.
          </p>
        </div>

        {/* Main 2-Step Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Step Progress Bar */}
          <div className="bg-[#1E2229] px-5 py-4 sm:px-8 text-white flex items-center justify-between gap-4 border-b border-[#c4a323]/30">
            <div className="flex items-center gap-3 text-sm font-bold">
              <span
                className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-black ${
                  step === 1
                    ? 'bg-[#c4a323] text-[#1E2229]'
                    : 'bg-emerald-500 text-white'
                }`}
              >
                1
              </span>
              <span className={step === 1 ? 'text-white' : 'text-gray-300'}>
                Objekt
              </span>
              <span className="text-gray-600">/</span>
              <span
                className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-black ${
                  step === 2
                    ? 'bg-[#c4a323] text-[#1E2229]'
                    : 'bg-white/15 text-gray-300'
                }`}
              >
                2
              </span>
              <span className={step === 2 ? 'text-white' : 'text-gray-400'}>
                Kontakt
              </span>
            </div>

            <span className="text-sm text-gray-300 hidden sm:inline">
              Schritt {step} von 2
            </span>
          </div>

          {isSubmitted ? (
            <div className="p-6 sm:p-10 text-center space-y-5 bg-white">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-lg mx-auto">
                <h3 className="text-2xl font-black text-[#1E2229]">
                  Vielen Dank für Ihre Anfrage!
                </h3>
                <p className="text-base text-[#374151] leading-relaxed">
                  Ihre Angaben ({propertyType}, ca. {area} m², Orientierungsspanne {calculatedEstimate.lower} € – {calculatedEstimate.upper} €) sind bei {SITE_CONFIG.ownerName} eingegangen. Ich melde mich schnellstmöglich persönlich bei Ihnen.
                </p>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                <a
                  href={`https://wa.me/4922258305776?text=${encodeURIComponent(
                    `Hallo Herr Hussein, ich habe gerade eine Wertermittlung für meine Immobilie (${propertyType}, ca. ${area} m², ${location}) angefragt.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Rückfrage per WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setStep(1);
                    setPrivacyAccepted(false);
                  }}
                  className="px-5 py-3 min-h-[46px] rounded-xl bg-gray-100 hover:bg-gray-200 text-[#1E2229] font-semibold text-sm transition-colors cursor-pointer"
                >
                  Weitere Immobilie prüfen
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            <form
              onSubmit={handleGoToStep2}
              className="p-5 sm:p-8 space-y-6"
            >
              {/* Immobilienart */}
              <div>
                <span className="block text-sm font-bold text-[#1E2229] mb-3">
                  Art der Immobilie
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Einfamilienhaus', icon: Home },
                    { label: 'Doppel- / Reihenhaus', icon: Building2 },
                    { label: 'Eigentumswohnung', icon: Building },
                    { label: 'Mehrfamilienhaus', icon: Building2 },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isSelected = propertyType === item.label;
                    return (
                      <button
                        type="button"
                        key={item.label}
                        onClick={() => setPropertyType(item.label)}
                        className={`p-3.5 rounded-xl border text-left flex flex-col justify-between min-h-[84px] transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#c4a323] bg-[#c4a323]/12 text-[#1E2229] ring-1 ring-[#c4a323]'
                            : 'border-gray-200 bg-white hover:border-gray-300 text-[#374151]'
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 ${
                            isSelected ? 'text-[#9c8016]' : 'text-gray-500'
                          }`}
                        />
                        <span className="text-sm font-bold leading-snug">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Maße & Baujahr – auf Mobile immer 1-spaltig */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="wohnflaeche"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Wohnfläche (m²) *
                  </label>
                  <input
                    id="wohnflaeche"
                    type="number"
                    required
                    min="20"
                    max="2000"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] font-medium bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                    placeholder="z. B. 140"
                  />
                </div>

                <div>
                  <label
                    htmlFor="grundstueck"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Grundstück in m² (optional)
                  </label>
                  <input
                    id="grundstueck"
                    type="number"
                    min="0"
                    max="10000"
                    value={plotArea}
                    onChange={(e) => setPlotArea(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                    placeholder="z. B. 450"
                  />
                </div>

                <div>
                  <label
                    htmlFor="baujahr"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Baujahr (ca.) *
                  </label>
                  <input
                    id="baujahr"
                    type="number"
                    required
                    min="1850"
                    max="2026"
                    value={buildYear}
                    onChange={(e) => setBuildYear(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] font-medium bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                    placeholder="z. B. 2005"
                  />
                </div>
              </div>

              {/* Zustand & Standort – gekürzte, eindeutige Select-Optionen */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="zustand"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Zustand der Immobilie *
                  </label>
                  <select
                    id="zustand"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] font-medium bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                  >
                    <option value="Neuwertig / saniert">Neuwertig / saniert</option>
                    <option value="Gepflegt">Gepflegt</option>
                    <option value="Teilrenovierungsbedürftig">Teilrenovierungsbedürftig</option>
                    <option value="Sanierungsbedürftig">Sanierungsbedürftig</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="plz_ort"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    PLZ &amp; Ort *
                  </label>
                  <div className="relative">
                    <input
                      id="plz_ort"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3.5 pr-10 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] font-medium bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                      placeholder="z. B. 53340 Meckenheim"
                    />
                    <MapPin className="absolute right-3.5 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Vorhaben & Zeitrahmen */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="vorhaben"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Ihr Anliegen *
                  </label>
                  <select
                    id="vorhaben"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] font-medium bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                  >
                    <option value="Verkauf geplant">Verkauf geplant</option>
                    <option value="Finanzierung / Anschlussfinanzierung">Finanzierung / Anschlussfinanzierung</option>
                    <option value="Kapitalbeschaffung">Kapitalbeschaffung</option>
                    <option value="Erbauseinandersetzung / Scheidung">Erbe / Scheidung</option>
                    <option value="Reine Orientierung">Reine Orientierung</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="zeitrahmen"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Geplanter Zeitrahmen *
                  </label>
                  <select
                    id="zeitrahmen"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[46px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] font-medium bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                  >
                    <option value="1 bis 3 Monate">1 bis 3 Monate</option>
                    <option value="In 3 bis 6 Monaten">In 3 bis 6 Monaten</option>
                    <option value="In 6 bis 12 Monaten">In 6 bis 12 Monaten</option>
                    <option value="Noch offen">Noch offen</option>
                  </select>
                </div>
              </div>

              {/* Erste Richtwert-Orientierung */}
              <div className="bg-[#1E2229] text-white p-5 rounded-xl border border-[#c4a323]/40">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e2c248] block mb-1">
                      Erste Orientierungsspanne ({location || 'Region Meckenheim'})
                    </span>
                    <div className="text-2xl sm:text-3xl font-black text-white">
                      {calculatedEstimate.lower} € – {calculatedEstimate.upper} €
                    </div>
                    <p className="text-sm text-gray-300 mt-1">
                      Unverbindlicher Richtwert für {propertyType}, ca. {area} m², Zustand: {condition}.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Weiter zu Schritt 2: Persönliche Auswertung anfordern</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-6">
              {/* Kompakte Zusammenfassung aus Schritt 1 */}
              <div className="bg-[#F8F9FA] border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-sm text-[#374151]">
                  <strong className="text-[#1E2229] block">
                    {propertyType} · ca. {area} m² · Baujahr {buildYear} ({condition})
                  </strong>
                  <span>
                    {location} · Richtwert: {calculatedEstimate.lower} € – {calculatedEstimate.upper} €
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9c8016] hover:text-[#1E2229] shrink-0 cursor-pointer min-h-[40px]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Objektdaten ändern</span>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-[#1E2229]">
                    Wohin darf ich Ihre persönliche Einschätzung senden?
                  </h3>
                  <p className="text-sm text-[#4A505C] mt-1">
                    Ich prüfe Lage, Ausstattung und Marktsituation im Detail und bespreche den realistischen Wert direkt mit Ihnen.
                  </p>
                </div>

                {/* Ein einziges Name-Feld (keine Anrede, kein Vorname/Nachname-Split) */}
                <div>
                  <label
                    htmlFor="val-fullname"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Ihr Name *
                  </label>
                  <input
                    id="val-fullname"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Vor- und Nachname"
                    className="w-full px-3.5 py-2.5 min-h-[48px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="val-phone"
                      className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                    >
                      Telefonnummer *
                    </label>
                    <input
                      id="val-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="z. B. 0177 1234567"
                      className="w-full px-3.5 py-2.5 min-h-[48px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="val-email"
                      className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                    >
                      E-Mail-Adresse *
                    </label>
                    <input
                      id="val-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={emailVal}
                      onChange={(e) => setEmailVal(e.target.value)}
                      placeholder="name@beispiel.de"
                      className="w-full px-3.5 py-2.5 min-h-[48px] border border-gray-300 rounded-xl text-base sm:text-sm text-[#1E2229] bg-[#F8F9FA] focus:bg-white focus:outline-hidden focus:border-[#c4a323]"
                    />
                  </div>
                </div>

                {/* Einheitliche Datenschutz-Checkbox */}
                <label className="flex items-start gap-3 pt-1 cursor-pointer">
                  <input
                    id="val-datenschutz"
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-[#c4a323] focus:ring-[#c4a323] shrink-0"
                  />
                  <span className="text-sm text-[#4A505C] leading-relaxed">
                    Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Wertermittlungsanfrage verarbeitet werden. Informationen finden Sie in der{' '}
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
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {submitError}
                </div>
              )}

              <div className="space-y-3">
                <button
                  type="submit"
                  id="submit-valuation-btn"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 min-h-[50px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] disabled:opacity-50 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {isSubmitting
                      ? 'Anfrage wird übermittelt…'
                      : 'Kostenlose Wertermittlung anfordern'}
                  </span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <p className="text-sm text-[#4A505C] text-center">
                  Kostenlos und unverbindlich. Ich melde mich schnellstmöglich persönlich bei Ihnen.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
