import React, { useState } from 'react';
import {
  Phone,
  Smartphone,
  MessageCircle,
  Mail,
  MapPin,
  CalendarClock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { submitLeadForm } from '../utils/formSubmit';

interface ClosingCtaContactProps {
  onOpenLegal: (modal: 'datenschutz') => void;
}

export const ClosingCtaContact: React.FC<ClosingCtaContactProps> = ({
  onOpenLegal,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Baufinanzierung');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) {
      setErrorMessage('Bitte stimmen Sie den Datenschutzhinweisen zu.');
      return;
    }
    setSubmitting(true);
    setErrorMessage(null);

    const result = await submitLeadForm({
      _subject: `Rückruf-Anfrage (${topic}): ${name.trim()}`,
      Formular: 'Abschluss-Rückruf',
      Name: name.trim(),
      Telefonnummer: phone.trim(),
      Thema: topic,
      Datum: new Date().toLocaleString('de-DE'),
    });

    setSubmitting(false);
    if (result.ok) {
      setSubmitted(true);
    } else {
      setErrorMessage(
        result.message ||
          'Übermittlung fehlgeschlagen. Bitte rufen Sie direkt an oder schreiben Sie an info@rheinfinanz.com.'
      );
    }
  };

  return (
    <section
      id="kontakt"
      className="py-16 sm:py-20 bg-[#1E2229] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Schluss-Call-to-Action Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#e2c248] mb-3">
            Persönliches Erstgespräch
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
            Sie haben eine Immobilie im Blick?
          </h2>
          <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
            Lassen Sie uns 15 Minuten sprechen, kostenlos und ohne Verpflichtung. Sie erhalten eine klare Einschätzung zu Machbarkeit, Zinsrahmen und den nächsten Schritten.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Links: Rückruf anfordern Formular */}
          <div className="lg:col-span-7 bg-white text-[#1E2229] rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1E2229] mb-2">
              Rückruf anfordern
            </h3>
            <p className="text-sm sm:text-base text-[#4A505C] mb-6">
              Hinterlassen Sie kurz Ihren Namen und Ihre Telefonnummer – ich rufe Sie persönlich zurück.
            </p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[#1E2229] mb-2">
                  Vielen Dank für Ihre Rückruf-Anfrage!
                </h4>
                <p className="text-sm text-[#374151] leading-relaxed mb-4">
                  Ihre Angaben wurden erfolgreich an {SITE_CONFIG.ownerName} übermittelt. Ich melde mich schnellstmöglich persönlich bei Ihnen.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setPhone('');
                    setPrivacyAccepted(false);
                  }}
                  className="text-sm font-semibold text-[#9c8016] hover:underline cursor-pointer"
                >
                  Weitere Anfrage senden
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="callback-name"
                    className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                  >
                    Ihr Name *
                  </label>
                  <input
                    id="callback-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Vor- und Nachname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#F8F9FA] border border-gray-300 rounded-xl px-4 py-3 min-h-[48px] text-base sm:text-sm text-[#1E2229] focus:outline-none focus:border-[#c4a323] focus:bg-white transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="callback-phone"
                      className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                    >
                      Telefonnummer *
                    </label>
                    <input
                      id="callback-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="z. B. 0177 1234567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#F8F9FA] border border-gray-300 rounded-xl px-4 py-3 min-h-[48px] text-base sm:text-sm text-[#1E2229] focus:outline-none focus:border-[#c4a323] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="callback-topic"
                      className="block text-sm font-semibold text-[#1E2229] mb-1.5"
                    >
                      Worum geht es?
                    </label>
                    <select
                      id="callback-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-[#F8F9FA] border border-gray-300 rounded-xl px-4 py-3 min-h-[48px] text-base sm:text-sm text-[#1E2229] focus:outline-none focus:border-[#c4a323] focus:bg-white transition-colors"
                    >
                      <option value="Baufinanzierung">Baufinanzierung / Kauf</option>
                      <option value="Anschlussfinanzierung">Anschlussfinanzierung</option>
                      <option value="Privatkredit">Privatkredit / Umschuldung</option>
                      <option value="Firmenkredit">Firmenkredit</option>
                      <option value="Immobilienbewertung">Immobilienwert</option>
                      <option value="Strom & Gas">Strom- &amp; Gas-Tarifcheck</option>
                    </select>
                  </div>
                </div>

                {/* Einheitlicher Datenschutzhinweis */}
                <label className="flex items-start gap-3 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-gray-300 text-[#c4a323] focus:ring-[#c4a323] shrink-0"
                  />
                  <span className="text-sm text-[#4A505C] leading-relaxed">
                    Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Rückruf-Anfrage verarbeitet werden. Weitere Informationen finden Sie in der{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('datenschutz')}
                      className="text-[#9c8016] font-semibold underline hover:text-[#1E2229] cursor-pointer"
                    >
                      Datenschutzerklärung
                    </button>
                    . *
                  </span>
                </label>

                {errorMessage && (
                  <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 rounded-xl p-3.5 text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#c4a323] hover:bg-[#b0911c] disabled:opacity-60 text-[#1E2229] font-bold text-base py-3.5 px-6 min-h-[50px] rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Anfrage wird gesendet…
                    </>
                  ) : (
                    <>
                      Rückruf anfordern
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-sm text-[#4A505C] text-center">
                  Kostenlos und unverbindlich. Ich melde mich schnellstmöglich persönlich bei Ihnen.
                </p>
              </form>
            )}
          </div>

          {/* Rechts: Genau EIN klarer Kontaktblock + Standort-Karte */}
          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">
                Direkter Kontakt
              </h3>
              <p className="text-sm text-gray-300">
                {SITE_CONFIG.companyName} · Inhaber {SITE_CONFIG.ownerName}
              </p>
            </div>

            <div className="space-y-4 text-sm sm:text-base">
              {/* Festnetz – genau einmal */}
              <a
                href={SITE_CONFIG.phoneLandlineHref}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors min-h-[52px]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#c4a323]/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#e2c248]" />
                </div>
                <div>
                  <div className="text-xs text-gray-300">Festnetz Meckenheim</div>
                  <div className="font-semibold text-white">
                    {SITE_CONFIG.phoneLandlineDisplay}
                  </div>
                </div>
              </a>

              {/* Mobil – genau einmal */}
              <a
                href={SITE_CONFIG.phoneMobileHref}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors min-h-[52px]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#c4a323]/15 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-[#e2c248]" />
                </div>
                <div>
                  <div className="text-xs text-gray-300">Mobil</div>
                  <div className="font-semibold text-white">
                    {SITE_CONFIG.phoneMobileDisplay}
                  </div>
                </div>
              </a>

              {/* WhatsApp – genau einmal */}
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-colors min-h-[52px]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#25D366]/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <div className="text-xs text-gray-200">Schnelle Nachricht</div>
                  <div className="font-semibold text-white">
                    Per WhatsApp schreiben
                  </div>
                </div>
              </a>

              {/* E-Mail – genau einmal */}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors min-h-[52px]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#c4a323]/15 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#e2c248]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-gray-300">E-Mail</div>
                  <div className="font-semibold text-white break-all">
                    {SITE_CONFIG.email}
                  </div>
                </div>
              </a>
            </div>

            {/* Bürostandort-Karte (DSGVO-konform ohne ungefragtes Drittanbieter-Iframe) */}
            <div className="rounded-xl bg-[#16191f] border border-white/10 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#e2c248] shrink-0 mt-0.5" />
                <div className="text-sm text-gray-200">
                  <div className="font-semibold text-white">Büro Meckenheim</div>
                  <div>{SITE_CONFIG.fullAddress}</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-200">
                <CalendarClock className="w-5 h-5 text-[#e2c248] shrink-0" />
                <span>{SITE_CONFIG.appointmentNote}</span>
              </div>
              <a
                href={SITE_CONFIG.googleMapsRouteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#e2c248] hover:underline pt-1"
              >
                Anfahrt über Google Maps öffnen
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
