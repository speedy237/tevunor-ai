import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) <= 1180;

async function openNav(page: Page) {
  if (isMobile(page)) await page.getByRole('button', { name: /Ouvrir le menu|Open menu/ }).click();
}

const routes = {
  fr: ['/fr/', '/fr/ezaria/', '/fr/ezaria/demo/', '/fr/approche/', '/fr/equipe/', '/fr/partenariats/', '/fr/contact/', '/fr/informations/'],
  en: ['/en/', '/en/ezaria/', '/en/ezaria/demo/', '/en/approach/', '/en/team/', '/en/partnerships/', '/en/contact/', '/en/legal/'],
};

test('liens directs : chaque rubrique répond avec un titre, une description et un seul h1', async ({ page }) => {
  for (const path of [...routes.fr, ...routes.en]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page).toHaveTitle(/Ezaria HealthCare System|EZARIA/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://ezariahealth.com${path}`);
  }
});

test('signature exacte et titre de l’accueil en français et en anglais', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.locator('[data-signature]')).toHaveText('L’intelligence qui éclaire la médecine.');
  await expect(page.locator('[data-signature] em')).toHaveText('la médecine.');
  await expect(page.locator('h1')).toHaveText('Que change ce résultat pour ma patiente ?');
  await page.goto('/en/');
  await expect(page.locator('[data-signature]')).toHaveText('Intelligence that illuminates medicine.');
  await expect(page.locator('[data-signature] em')).toHaveText('medicine.');
  await expect(page.locator('h1')).toHaveText('What does this result change for my patient?');
});

test('accueil : les trois cofondateurs dans le même ordre, lien vers l’équipe', async ({ page }) => {
  const order = ['Raissa Nzouadjeu', 'Gael Kamdem', 'Jordan Yiyueme'];
  for (const [path, link, target] of [['/fr/', 'Découvrir l’équipe', /\/fr\/equipe\/$/], ['/en/', 'Meet the team', /\/en\/team\/$/]] as const) {
    await page.goto(path);
    const names = await page.locator('.founders .founder__name').allInnerTexts();
    expect(names.map((n) => n.split(',')[0].trim())).toEqual(order);
    await expect(page.locator('.founders .founder__function').first()).not.toBeEmpty();
    await page.getByRole('link', { name: link }).click();
    await expect(page).toHaveURL(target);
    const teamNames = await page.locator('.founder__name').allInnerTexts();
    expect(teamNames.map((n) => n.split(',')[0].trim())).toEqual(order);
    await expect(page.locator('.founder__bio')).toHaveCount(3);
  }
});

test('le logo ramène à l’accueil', async ({ page }) => {
  await page.goto('/fr/equipe/');
  await page.getByRole('link', { name: /HealthCare System.*accueil/ }).first().click();
  await expect(page).toHaveURL(/\/fr\/$/);
});

test('menu : navigation vers chaque rubrique, menu mobile au clavier', async ({ page }) => {
  await page.goto('/fr/');
  await openNav(page);
  if (isMobile(page)) {
    await expect(page.getByRole('button', { name: 'Fermer le menu' })).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Ouvrir le menu' })).toHaveAttribute('aria-expanded', 'false');
    await openNav(page);
  }
  await page.getByRole('navigation', { name: 'Navigation principale' }).first().getByRole('link', { name: 'Partenariats' }).click();
  await expect(page).toHaveURL(/\/fr\/partenariats\/$/);
  await expect(page.locator('h1')).toContainText('Travailler avec');
});

test('le sélecteur de langue conserve la rubrique consultée', async ({ page }) => {
  await page.goto('/fr/approche/');
  await openNav(page);
  await page.getByRole('link', { name: /Read this page in English/ }).click();
  await expect(page).toHaveURL(/\/en\/approach\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await openNav(page);
  await page.getByRole('link', { name: /Lire cette page en français/ }).click();
  await expect(page).toHaveURL(/\/fr\/approche\/$/);
});

test('parcours : trois étapes, chronologie illustrative, lien vers l’approche', async ({ page }) => {
  await page.goto('/fr/ezaria/demo/');
  await expect(page.locator('.step')).toHaveCount(3);
  await expect(page.locator('.timeline__item')).toHaveCount(3);
  await expect(page.locator('.timeline__time').first()).toHaveText('09:10');
  await expect(page.locator('.timeline__note')).toContainText('Scénario illustratif');
  await page.getByRole('link', { name: 'Découvrir notre approche' }).click();
  await expect(page).toHaveURL(/\/fr\/approche\/$/);
  await page.goto('/en/ezaria/demo/');
  await expect(page.locator('h1')).toHaveText('A result arrives between appointments');
});

test('EZARIA : tableau des critères avec statuts icône + texte, sans score', async ({ page }) => {
  await page.goto('/fr/ezaria/');
  const table = page.locator('.study__table');
  await expect(table.locator('tbody tr')).toHaveCount(3);
  await expect(table.locator('.status--documented')).toHaveCount(2);
  await expect(table.locator('.status--toCheck')).toHaveText(/À vérifier dans le dossier d’oncologie/);
  await expect(page.locator('.study__note')).toContainText('illustratifs');
  await expect(page.locator('main')).not.toContainText(/score|éligible\b/i);
  await page.getByRole('link', { name: 'Explorer le parcours en oncologie' }).click();
  await expect(page).toHaveURL(/\/fr\/ezaria\/demo\/$/);
});

test('partenariats : les trois profils présélectionnent le bon sujet', async ({ page }) => {
  for (const topic of ['care', 'research', 'tech']) {
    await page.goto('/fr/partenariats/');
    await page.locator(`[data-topic-link="${topic}"]`).click();
    await expect(page.locator('[data-topic]')).toHaveValue(topic);
    await expect(page.locator('[data-draft]')).not.toHaveValue('');
  }
  await page.goto('/en/partnerships/');
  await page.locator('[data-topic-link="tech"]').click();
  await expect(page.locator('[data-draft]')).toHaveValue(/exchange of a result between our systems/);
});

test('contact : adresse réelle, brouillon conservé, copie, lien messagerie', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/fr/contact/');
  await expect(page.getByText('Adresse fictive de démonstration')).toHaveCount(0);
  await expect(page.locator('.composer__email')).toHaveText('contact@ezariahealth.com');
  await expect(page.getByText('N’incluez aucune donnée de santé personnelle.')).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute('href', /^mailto:contact@ezariahealth\.com/);
  await page.locator('[data-topic]').selectOption('research');
  await page.locator('[data-draft]').fill('Brouillon modifié');
  await page.getByLabel('Nom').fill('Dre Exemple');
  await page.getByLabel('Établissement').fill('Centre fictif');
  await page.locator('[data-topic]').selectOption('tech');
  await page.locator('[data-topic]').selectOption('research');
  await expect(page.locator('[data-draft]')).toHaveValue('Brouillon modifié');
  await page.reload();
  await page.locator('[data-topic]').selectOption('research');
  await expect(page.locator('[data-draft]')).toHaveValue('Brouillon modifié');
  await expect(page.getByLabel('Nom')).toHaveValue('Dre Exemple');
  await page.getByRole('button', { name: 'Copier le message' }).click();
  await expect(page.locator('[data-feedback]')).not.toBeEmpty();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe('Brouillon modifié\n\nDre Exemple\nCentre fictif');
  await expect(page.locator('[data-mailto]')).toHaveAttribute('href', /subject=.*body=Brouillon%20modifi%C3%A9/);
});

test('aucune requête vers un service externe', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost:4321')) external.push(r.url()); });
  for (const path of ['/fr/', '/fr/ezaria/demo/', '/fr/contact/']) await page.goto(path);
  await page.getByRole('button', { name: 'Copier le message' }).click();
  expect(external).toEqual([]);
});

test('aucune photo sur la page équipe (pas de faux portrait)', async ({ page }) => {
  for (const path of ['/fr/equipe/', '/en/team/']) {
    await page.goto(path);
    expect(await page.locator('main img').count()).toBe(0);
  }
});

test('accessibilité WCAG 2.2 AA (axe) sur toutes les pages', async ({ page }) => {
  for (const path of [...routes.fr, ...routes.en]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map((v) => `${path} ${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
  }
});
