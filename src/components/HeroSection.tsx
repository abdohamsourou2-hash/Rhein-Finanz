import {
  Phone,
  MessageSquare,
  ArrowRight,
  Landmark,
  ShieldCheck,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import { GoogleRating } from './GoogleRating';
import { SITE_CONFIG } from '../config/siteConfig';

export default function HeroSection() {
  const registerNumber = SITE_CONFIG.VERMITTLER_REGISTER_NUMMER.trim();

  return (
    <section className="relative overflow-hidden bg-white border-b border-gray-200/90 pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Linke Spalte: Nutzenorientierte Headline, Subheadline, 1 Haupt-CTA + Zweitoptionen + Vertrauenszeile */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-semibold text-[#9c8016] tracking-wide">
              Rhein-Finanz · Meckenheim, Bonn &amp; Rhein-Sieg-Kreis
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#1E2229] tracking-tight leading-[1.14]">
              Baufinanzierung in Meckenheim: persönlich, schnell und auch dann, wenn Hausbanken abwinken
            </h1>

            <p className="text-base sm:text-lg text-[#374151] leading-relaxed max-w-2xl">
              <strong className="text-[#1E2229]">Hamo Hussein</strong>, Bankkaufmann mit über 15 Jahren Erfahrung, vergleicht für Sie über 400 Darlehensgeber. Persönlich, transparent und ohne Kosten für Sie.
            </p>

            {/* Haupt-Button + kleinere Zweitoptionen */}
            <div className="pt-1 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <a
                  href="#zinsrechner"
                  id="hero-primary-cta"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[52px] rounded-xl font-bold text-base text-[#1E2229] bg-[#c4a323] hover:bg-[#b3921b] transition-colors shadow-md hover:shadow-lg"
                >
                  <span>Kostenlose Finanzierungsprüfung starten</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </a>
              </div>

              {/* Zweitoptionen: bewusst dezenter und nicht gleichwertig konkurrierend */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#374151]">
                <span className="text-sm text-[#5a6270]">Oder direkt sprechen:</span>
                <a
                  href={SITE_CONFIG.phoneLandlineHref}
                  id="hero-call-secondary"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E2229] hover:text-[#9c8016] transition-colors py-1 min-h-[40px]"
                >
                  <Phone className="w-4 h-4 text-[#9c8016] shrink-0" />
                  <span>{SITE_CONFIG.phoneLandlineDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-secondary"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1E2229] hover:text-[#15803d] transition-colors py-1 min-h-[40px]"
                >
                  <MessageSquare className="w-4 h-4 text-[#16a34a] shrink-0" />
                  <span>Per WhatsApp schreiben</span>
                </a>
              </div>
            </div>

            {/* Kompakte Vertrauenszeile direkt unter dem Button */}
            <div className="pt-3 border-t border-gray-200 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#374151]">
              <GoogleRating theme="light" size="sm" />
              <span className="text-gray-300" aria-hidden="true">·</span>
              <span className="font-medium text-[#1E2229]">
                Über 15 Jahre Bankerfahrung
              </span>
              <span className="text-gray-300" aria-hidden="true">·</span>
              <span className="font-medium text-[#1E2229]">
                Erlaubnis nach § 34i GewO
              </span>
              {registerNumber && (
                <>
                  <span className="text-gray-300" aria-hidden="true">·</span>
                  <span className="font-medium text-[#1E2229]">
                    Reg.-Nr. {registerNumber}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Rechte Spalte: Echtes Portrait von Hamo Hussein (ohne Stockfoto, ohne Badge-Inflation) */}
          <div className="lg:col-span-5">
            <div className="max-w-sm mx-auto lg:max-w-none bg-[#F8F9FA] rounded-2xl p-2.5 border border-gray-200 shadow-sm">
              <div className="relative aspect-[4/4.3] sm:aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#1E2229]">
                <img
                  src="/hamo-portrait.jpg"
                  alt="Hamo Hussein – Bankkaufmann und Inhaber von Rhein-Finanz in Meckenheim"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2229]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 bg-[#1E2229]/90 backdrop-blur-sm border border-white/15 rounded-xl px-3.5 py-2.5 text-white">
                  <div className="text-sm font-bold leading-snug">
                    {SITE_CONFIG.ownerName}
                  </div>
                  <div className="text-sm text-gray-200">
                    Bankkaufmann &amp; Inhaber · Meckenheim
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Eine einzige, kompakte Vorteilsleiste (max. 3 Punkte, keine Dopplungen).
            Auf Desktop direkt sichtbar; auf Mobile eingeklappt, damit der Rechner schnell im Blick ist. */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-4 mt-10 pt-8 border-t border-gray-200">
          <div className="flex items-start gap-3.5 bg-[#F8F9FA] border border-gray-200 rounded-xl p-4">
            <div className="w-10 h-10 rounded-lg bg-[#1E2229] flex items-center justify-center shrink-0 text-[#c4a323]">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#1E2229] text-sm mb-0.5">
                Über 400 Darlehensgeber im Vergleich
              </h2>
              <p className="text-sm text-[#4A505C] leading-snug">
                Banken, Sparkassen, Volksbanken, Bausparkassen und KfW – statt nur einer einzigen Hausbank.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-[#F8F9FA] border border-gray-200 rounded-xl p-4">
            <div className="w-10 h-10 rounded-lg bg-[#1E2229] flex items-center justify-center shrink-0 text-[#c4a323]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#1E2229] text-sm mb-0.5">
                Über 15 Jahre Bank- &amp; Krediterfahrung
              </h2>
              <p className="text-sm text-[#4A505C] leading-snug">
                Ich kenne die Vergabekriterien aus der Praxis und bereite Ihre Anfrage bankenkonform auf.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 bg-[#F8F9FA] border border-gray-200 rounded-xl p-4">
            <div className="w-10 h-10 rounded-lg bg-[#1E2229] flex items-center justify-center shrink-0 text-[#c4a323]">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#1E2229] text-sm mb-0.5">
                Persönlich vor Ort in Meckenheim
              </h2>
              <p className="text-sm text-[#4A505C] leading-snug">
                Ein fester Ansprechpartner von der ersten Prüfung bis zum Notartermin und zur Auszahlung.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile: Vorteile dezent einklappbar, damit der Rechner sofort erreichbar bleibt */}
        <details className="lg:hidden mt-6 bg-[#F8F9FA] border border-gray-200 rounded-xl p-3.5 group">
          <summary className="list-none flex items-center justify-between text-sm font-bold text-[#1E2229] cursor-pointer min-h-[36px]">
            <span>Ihre 3 wichtigsten Vorteile im Überblick</span>
            <ChevronDown className="w-4 h-4 text-[#9c8016] transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-3 pt-3 border-t border-gray-200 space-y-2.5 text-sm text-[#374151]">
            <li>
              <strong className="text-[#1E2229]">Über 400 Darlehensgeber:</strong> Unabhängiger Zinsvergleich statt nur einer Hausbank.
            </li>
            <li>
              <strong className="text-[#1E2229]">Über 15 Jahre Bankerfahrung:</strong> Praxiswissen aus der Kreditprüfung, auch bei kniffligen Fällen.
            </li>
            <li>
              <strong className="text-[#1E2229]">Persönlich in Meckenheim:</strong> Direkte Begleitung bis zum Notartermin und zur Auszahlung.
            </li>
          </ul>
        </details>
      </div>
    </section>
  );
}
