/**
 * Configuration centrale du portail.
 * Remplacer ici l'adresse de contact, le mode démonstration et les mentions légales.
 */
export const site = {
  companyName: 'Ezaria HealthCare System',
  productName: 'EZARIA',
  /** Adresse réelle validée par Louis (2026-12-10). */
  contactEmail: 'contact@ezariahealth.com',
  /** `true` = adresse fictive : pas de lien mailto, mention « adresse fictive » affichée. */
  demoContact: false as boolean,
  /** Domaine validé (2026-12-10). */
  url: 'https://ezariahealth.com',
  /** Tant que `true` : noindex sur toutes les pages (prévisualisation, avant accord de mise en ligne). */
  preview: true,
  year: 2026,
  /** Mentions légales : champs vides = masqués sur la page Informations. */
  legal: {
    publisher: '',
    legalForm: '',
    address: '',
    registration: '',
    publicationDirector: '',
    host: '',
  },
} as const;
