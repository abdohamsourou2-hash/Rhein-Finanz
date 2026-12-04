/**
 * Zentrale Konfigurationswerte für Rhein-Finanz (Meckenheim).
 *
 * Hinweis zur Vermittlerregister-Nummer (§ 34i GewO):
 * Solange VERMITTLER_REGISTER_NUMMER leer ist (''), wird auf der gesamten
 * Website weder ein Platzhalter noch ein Hinweistext angezeigt.
 * Sobald die Registernummer vorliegt, einfach hier eintragen (z. B. 'D-W-123-XXXX-XX').
 */
export const SITE_CONFIG = {
  companyName: 'Rhein-Finanz',
  ownerName: 'Hamo Hussein',
  ownerRole: 'Bankkaufmann & Inhaber',
  street: 'Hauptstraße 68',
  postalCode: '53340',
  city: 'Meckenheim',
  fullAddress: 'Hauptstraße 68, 53340 Meckenheim',
  phoneLandlineDisplay: '02225 8305776',
  phoneLandlineHref: 'tel:+4922258305776',
  phoneMobileDisplay: '0177 5169324',
  phoneMobileHref: 'tel:+491775169324',
  whatsappHref:
    'https://wa.me/4922258305776?text=Hallo%20Herr%20Hussein,%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20pers%C3%B6nliche%20Finanzierungsberatung.',
  email: 'info@rheinfinanz.com',
  appointmentNote: 'Termine nach Absprache',
  /**
   * Bleibt komplett unsichtbar, solange der Wert leer ist.
   * Kein Platzhaltertext auf der Website.
   */
  VERMITTLER_REGISTER_NUMMER: '',
  googleMapsRouteHref:
    'https://www.google.com/maps/search/?api=1&query=Hauptstra%C3%9Fe+68,+53340+Meckenheim',
} as const;
