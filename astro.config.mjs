// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Pas de `site` tant que le domaine n'est pas validé : aucune URL canonique.
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
