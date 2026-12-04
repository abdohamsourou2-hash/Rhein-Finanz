import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const CENTRAL_FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Beratung & Kosten',
    question: 'Was kostet mich Ihre Beratung?',
    answer:
      'Für Sie ist die Beratung kostenlos und unverbindlich. Es fallen keine Beratungs- oder Vermittlungsgebühren für Sie an. Sie entscheiden in Ruhe, ob ein Angebot zu Ihrem Vorhaben passt.',
  },
  {
    category: 'Beratung & Kosten',
    question: 'Wie kommen Sie an die Zinsen der Banken und wer bezahlt Sie?',
    answer:
      'Über mein Partnernetzwerk habe ich Zugriff auf die Konditionen von über 400 Darlehensgebern – darunter regionale Sparkassen, Volksbanken, Geschäftsbanken, Bausparkassen und Versicherer. Meine Vergütung zahlt der Darlehensgeber, wenn Ihre Finanzierung zustande kommt. Alle Konditionen und Unterschiede lege ich Ihnen vorher transparent offen.',
  },
  {
    category: 'Schufa & Bonität',
    question: 'Wirkt sich meine Anfrage auf meine Schufa aus?',
    answer:
      'Hier muss man klar unterscheiden: Eine erste Konditionsanfrage zum Vergleichen der Zinsen ist in der Regel Schufa-neutral und verschlechtert Ihren Score nicht. Erst wenn Sie sich für ein konkretes Angebot entscheiden und wir gemeinsam einen verbindlichen Kreditantrag stellen, erfolgt eine reguläre Kreditanfrage bei der Schufa. Darauf weise ich Sie vorab immer ausdrücklich hin.',
  },
  {
    category: 'Baufinanzierung',
    question: 'Was kann ich tun, wenn meine Hausbank abgelehnt hat?',
    answer:
      'Eine Absage der Hausbank bedeutet häufig nicht, dass Ihr Vorhaben nicht finanzierbar ist. Jede Bank prüft nach eigenen internen Richtlinien – zum Beispiel bei Selbstständigkeit, Befristung, geringem Eigenkapital oder Modernisierungsbedarf. Im Erstgespräch schauen wir uns gemeinsam an, woran es gelegen hat und welche der über 400 Darlehensgeber andere Bewertungsmaßstäbe anlegen.',
  },
  {
    category: 'Baufinanzierung',
    question: 'Welche Unterlagen brauche ich für eine Baufinanzierung?',
    answer:
      'Für den ersten Überblick reichen zunächst Ihre Eckdaten zu Objekt, Einkommen und Eigenkapital. Für konkrete Bankangebote werden in der Regel Personalausweis, die letzten drei Gehaltsabrechnungen (bei Selbstständigen BWA und Steuerbescheide), aktuelle Kontoauszüge, Nachweise zum Eigenkapital sowie Objektunterlagen wie Exposé, Grundbuchauszug, Wohnflächenberechnung und Energieausweis benötigt. Über unser digitales Kundenportal können Sie alles gebündelt übermitteln.',
  },
  {
    category: 'Baufinanzierung',
    question: 'Wie lange dauert es von der Anfrage bis zur Finanzierungszusage?',
    answer:
      'Nach unserem 15-minütigen Erstgespräch und sobald Ihre Unterlagen vollständig vorliegen, erhalten Sie eine strukturierte Übersicht der passenden Angebote. Die endgültige Prüfzeit hängt von der jeweiligen Bank und dem Objekt ab – bei vollständigen Unterlagen liegt eine Zusage häufig innerhalb von wenigen Werktagen bis etwa zwei Wochen vor.',
  },
  {
    category: 'Baufinanzierung',
    question: 'Ist eine Baufinanzierung auch mit wenig Eigenkapital möglich?',
    answer:
      'Je nach Einkommen, Bonität und Objekt kann eine Finanzierung auch mit geringerem Eigenkapital oder als Kaufpreisfinanzierung darstellbar sein. Mehr Eigenkapital verbessert in der Regel den Zinssatz, ist aber nicht bei jedem Darlehensgeber zwingend in voller Höhe erforderlich. Wir prüfen ehrlich, was tragfähig und sinnvoll für Sie ist.',
  },
  {
    category: 'Baufinanzierung',
    question: 'Wann sollte ich mich um eine Anschlussfinanzierung kümmern?',
    answer:
      'Am besten prüfen Sie Ihre Möglichkeiten bereits bis zu 36 Monate vor Ablauf Ihrer aktuellen Zinsbindung. Mit einem Forward-Darlehen können Sie sich die aktuellen Konditionen frühzeitig sichern – oder wir vergleichen rechtzeitig vor Ablauf, ob ein Bankwechsel gegenüber dem Angebot Ihrer bisherigen Bank deutliche Vorteile bringt.',
  },
  {
    category: 'Privatkredit',
    question: 'Wie schnell erfolgt die Auszahlung bei einem Privatkredit?',
    answer:
      'Bei einem Privatkredit vergleiche ich für Sie gezielt über 20 Partnerbanken. Nach erfolgreicher Prüfung, digitaler Legitimation und Vertragsabschluss erfolgt die Auszahlung je nach Bank und Bonität oft innerhalb von 24 bis 48 Stunden.',
  },
  {
    category: 'Privatkredit',
    question: 'Kann ich bestehende Ratenkredite umschulden oder sondertilgen?',
    answer:
      'Ja. Durch die Zusammenfassung mehrerer laufender Kredite oder teurer Dispokredite in eine einzige übersichtliche Rate lässt sich die monatliche Belastung in vielen Fällen spürbar senken. Zudem bieten viele Partnerbanken flexible Sondertilgungen oder eine vorzeitige Rückzahlung an – die genauen Bedingungen besprechen wir vor Abschluss.',
  },
];

export const CentralFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 bg-[#F8F9FA] border-t border-gray-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#9c8016] mb-2">
            Häufige Fragen
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E2229] tracking-tight mb-3">
            Antworten auf die wichtigsten Fragen
          </h2>
          <p className="text-base text-[#4A505C] max-w-2xl mx-auto">
            Klar und ohne Kleingedrucktes – zu Kosten, Schufa, Ablauf, Unterlagen sowie Baufinanzierung und Privatkredit.
          </p>
        </div>

        <div className="space-y-3">
          {CENTRAL_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden transition-shadow hover:shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 min-h-[56px] text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9c8016] shrink-0">
                      {item.category}
                    </span>
                    <span className="font-semibold text-[#1E2229] text-base leading-snug">
                      {item.question}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9c8016] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-base text-[#374151] leading-relaxed border-t border-gray-100">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
