import fr from './fr.json';
import en from './en.json';

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export type Dict = typeof fr;

const dicts: Record<Locale, Dict> = { fr, en: en as Dict };

export function t(lang: Locale): Dict {
  return dicts[lang];
}

/** Clés de page et slugs traduits. */
export const pages = ['home', 'ezaria', 'workflow', 'approach', 'team', 'partners', 'contact', 'legal'] as const;
export type PageKey = (typeof pages)[number];

const slugs: Record<PageKey, Record<Locale, string>> = {
  home: { fr: '', en: '' },
  ezaria: { fr: 'ezaria', en: 'ezaria' },
  // Route conservée (liens existants) : page « Parcours en oncologie ».
  workflow: { fr: 'ezaria/demo', en: 'ezaria/demo' },
  approach: { fr: 'approche', en: 'approach' },
  team: { fr: 'equipe', en: 'team' },
  partners: { fr: 'partenariats', en: 'partnerships' },
  contact: { fr: 'contact', en: 'contact' },
  legal: { fr: 'informations', en: 'legal' },
};

export function slugFor(page: PageKey, lang: Locale): string {
  return slugs[page][lang];
}

export function href(page: PageKey, lang: Locale, query = ''): string {
  const slug = slugs[page][lang];
  return `/${lang}/${slug ? slug + '/' : ''}${query}`;
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'fr' ? 'en' : 'fr';
}

export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? ''));
}
