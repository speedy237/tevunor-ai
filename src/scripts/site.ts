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
window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* Démonstration */
function initDemo(root: HTMLElement) {
  const inputs = $$<HTMLInputElement>('[data-protocol-input]', root);
  const panels = $$<HTMLElement>('[data-protocol]', root);
  const show = (key: string) => {
    panels.forEach((p) => (p.hidden = p.dataset.protocol !== key));
    inputs.forEach((i) => (i.checked = i.value === key));
  };
  inputs.forEach((i) => i.addEventListener('change', () => i.checked && show(i.value)));
  $<HTMLButtonElement>('[data-demo-reset]', root)?.addEventListener('click', () => {
    $$<HTMLDetailsElement>('details', root).forEach((det) => (det.open = false));
    show('a');
    inputs[0]?.focus();
  });
}
$$<HTMLElement>('[data-demo]').forEach(initDemo);

/* Fenêtre de démonstration : ouverte depuis chaque bouton, fermée par Échap, focus rendu */
const dialog = $<HTMLDialogElement>('[data-demo-dialog]');
let demoOpener: HTMLElement | null = null;
if (dialog) {
  $$<HTMLAnchorElement>('[data-demo-open]').forEach((link) =>
    link.addEventListener('click', (e) => {
      e.preventDefault();
      demoOpener = link;
      dialog.showModal();
      $<HTMLElement>('.demo__title', dialog)?.setAttribute('tabindex', '-1');
      $<HTMLElement>('.demo__title', dialog)?.focus();
    }),
  );
  $<HTMLButtonElement>('[data-dialog-close]', dialog)?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
  dialog.addEventListener('close', () => {
    demoOpener?.focus();
    demoOpener = null;
  });
}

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
  $<HTMLFormElement>('[data-composer-form]', composer)?.addEventListener('submit', (e) => e.preventDefault());
  $<HTMLButtonElement>('[data-copy]', composer)?.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('clipboard');
      await navigator.clipboard.writeText(draft.value);
      feedback.textContent = composer.dataset.copied ?? '';
    } catch {
      draft.focus();
      draft.select();
      feedback.textContent = composer.dataset.copyFailed ?? '';
    }
  });
}
export {};
