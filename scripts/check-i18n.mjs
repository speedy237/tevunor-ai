// Vérifie la parité FR/EN, les signatures exactes et les formulations interdites.
import { readFileSync } from 'node:fs';

const fr = JSON.parse(readFileSync(new URL('../src/i18n/fr.json', import.meta.url), 'utf8'));
const en = JSON.parse(readFileSync(new URL('../src/i18n/en.json', import.meta.url), 'utf8'));
const errors = [];

function shape(a, b, path) {
  if (Array.isArray(a) !== Array.isArray(b) || typeof a !== typeof b) {
    errors.push(`Type différent : ${path}`);
    return;
  }
  if (Array.isArray(a)) {
    if (a.length !== b.length) errors.push(`Longueur différente : ${path}`);
    a.forEach((v, i) => b[i] !== undefined && shape(v, b[i], `${path}[${i}]`));
  } else if (a && typeof a === 'object') {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!(k in a)) errors.push(`Clé absente en FR : ${path}.${k}`);
      else if (!(k in b)) errors.push(`Clé absente en EN : ${path}.${k}`);
      else shape(a[k], b[k], `${path}.${k}`);
    }
  } else if (typeof a === 'string' && (!a.trim() || !b.trim())) {
    errors.push(`Texte vide : ${path}`);
  }
}
shape(fr, en, '$');

const sigFr = `${fr.home.titleA} ${fr.home.titleB} ${fr.home.titleEm}`;
const sigEn = `${en.home.titleA} ${en.home.titleB} ${en.home.titleEm}`;
if (sigFr !== 'L’intelligence qui éclaire la médecine.') errors.push(`Signature FR modifiée : ${sigFr}`);
if (sigEn !== 'Intelligence that illuminates medicine.') errors.push(`Signature EN modifiée : ${sigEn}`);

const all = JSON.stringify(fr) + JSON.stringify(en);
const banned = [/TEVUNOR/i, /EZERIA/i, /\bguérit\b/i, /\bcures?\b/i, /\bdiagnostique\b/i, /\bdiagnoses\b/i, /\b(?:FDA|CE)[- ]?(?:approved|marqué|cleared)/i];
for (const re of banned) if (re.test(all)) errors.push(`Formulation interdite trouvée : ${re}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('i18n : parité FR/EN, signatures et formulations vérifiées.');
