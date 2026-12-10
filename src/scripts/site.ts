// Comportements du portail. Aucun appel réseau, aucune collecte.

const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/* En-tête : opaque au défilement */
const header = $<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-solid', window.scrollY > 24 || header.classList.contains('is-always-solid'));
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Menu mobile */
const burger = $<HTMLButtonElement>('[data-burger]');
const menu = $<HTMLElement>('[data-menu]');
function setMenu(open: boolean) {
  if (!burger || !header) return;
  header.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', (open ? burger.dataset.closeLabel : burger.dataset.openLabel) ?? '');
}
burger?.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  if (open) $<HTMLAnchorElement>('a', menu ?? document)?.focus();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    burger.focus();
  }
});
window.matchMedia('(min-width: 1181px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* Composition d'un message de contact, sans envoi */
const composer = $<HTMLElement>('[data-composer]');
if (composer) {
  const drafts = JSON.parse(composer.dataset.drafts ?? '{}') as Record<string, string>;
  const lang = composer.dataset.lang ?? 'fr';
  const topic = $<HTMLSelectElement>('[data-topic]', composer)!;
  const draft = $<HTMLTextAreaElement>('[data-draft]', composer)!;
  const feedback = $<HTMLElement>('[data-feedback]', composer)!;
  const key = (k: string) => `ezaria-draft-${lang}-${k}`;
  const load = (k: string) => {
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(key(k)); } catch { /* stockage indisponible */ }
    draft.value = saved ?? drafts[k] ?? '';
  };
  const params = new URLSearchParams(location.search);
  const wanted = params.get('sujet') ?? params.get('topic');
  if (wanted && wanted in drafts) topic.value = wanted;
  load(topic.value);
  topic.addEventListener('change', () => { feedback.textContent = ''; load(topic.value); });
  draft.addEventListener('input', () => {
    try { sessionStorage.setItem(key(topic.value), draft.value); } catch { /* stockage indisponible */ }
  });
  const fields = $$<HTMLInputElement>('[data-field]', composer);
  fields.forEach((f) => {
    const k = `ezaria-field-${f.dataset.field}`;
    try { f.value = sessionStorage.getItem(k) ?? ''; } catch { /* stockage indisponible */ }
    f.addEventListener('input', () => { try { sessionStorage.setItem(k, f.value); } catch { /* stockage indisponible */ } });
  });
  const compose = () => {
    const sign = fields.map((f) => f.value.trim()).filter(Boolean);
    return sign.length ? `${draft.value.trim()}\n\n${sign.join('\n')}` : draft.value;
  };
  const mailto = $<HTMLAnchorElement>('[data-mailto]', composer);
  const email = composer.dataset.email;
  const updateMailto = () => {
    if (!mailto || !email) return;
    const subject = topic.selectedOptions[0]?.textContent ?? '';
    mailto.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`;
  };
  [topic, draft, ...fields].forEach((el) => el.addEventListener('input', updateMailto));
  topic.addEventListener('change', updateMailto);
  updateMailto();
  $<HTMLFormElement>('[data-composer-form]', composer)?.addEventListener('submit', (e) => e.preventDefault());
  $<HTMLButtonElement>('[data-copy]', composer)?.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('clipboard');
      await navigator.clipboard.writeText(compose());
      feedback.textContent = composer.dataset.copied ?? '';
    } catch {
      draft.focus();
      draft.select();
      feedback.textContent = composer.dataset.copyFailed ?? '';
    }
  });
}
export {};
