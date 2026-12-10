# Portail Ezaria HealthCare System

Site institutionnel bilingue (FR/EN) d’Ezaria HealthCare System et de son produit en conception, EZARIA.
Règles du projet : voir [CLAUDE.md](CLAUDE.md).

## Démarrer

```bash
npm ci
npm run dev        # http://localhost:4321/fr/
npm run verify     # types, parité FR/EN, build, recette Playwright + axe
```

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Textes FR / EN | `src/i18n/fr.json`, `src/i18n/en.json` |
| Adresse de contact, mode démonstration, mentions légales | `src/config/site.ts` |
| Couleurs et dimensions | `src/styles/tokens.css` |
| Logo officiel (SVG) | `public/marque/`, `src/components/Logo.astro` |
| Slugs des pages | `src/i18n/index.ts` |

La planche de marque interne (non indexée) est servie sur `/brand/`.
