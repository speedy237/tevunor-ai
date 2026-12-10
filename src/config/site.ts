/**
 * Configuration centrale du portail.
 * Remplacer ici l'adresse de contact, le mode démonstration et les mentions légales.
 */
export const site = {
  companyName: 'Ezaria HealthCare System',
  productName: 'EZARIA',
  /** Adresse fictive : domaine réservé `.example`, aucun envoi possible. */
  contactEmail: 'contact@ezaria-health.example',
  /** Tant que `true` : pas de lien mailto, pas d'envoi, mention « adresse fictive » affichée. */
  demoContact: true,
  /** Tant que `true` : noindex sur toutes les pages, pas d'URL canonique. */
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
