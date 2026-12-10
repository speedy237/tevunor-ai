import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) <= 960;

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

test('signature exacte en français et en anglais', async ({ page }) => {
  await page.goto('/fr/');
  await expect(page.locator('h1')).toHaveText('L’intelligence qui éclaire la médecine.');
  await expect(page.locator('h1 em')).toHaveText('la médecine.');
  await page.goto('/en/');
  await expect(page.locator('h1')).toHaveText('Intelligence that illuminates medicine.');
  await expect(page.locator('h1 em')).toHaveText('medicine.');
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
  await expect(page.locator('h1')).toContainText('Construire EZARIA');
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

test('démo : protocole A puis B, dépli, réinitialisation', async ({ page }) => {
  await page.goto('/fr/ezaria/demo/');
  const demo = page.locator('[data-demo]');
  await expect(demo.getByText('Simulation • Dossier et protocoles fictifs')).toBeVisible();
  await expect(demo.locator('[data-protocol]:visible .demo__count')).toContainText('1 point à vérifier');
  await demo.getByRole('radio', { name: 'Protocole B' }).check();
  await expect(demo.locator('[data-protocol]:visible .demo__count')).toContainText('2 points à vérifier');
  await expect(demo.locator('[data-protocol]:visible')).toContainText('Imagerie de référence disponible');
  const row = demo.locator('[data-protocol]:visible summary').nth(2);
  await row.click();
  await expect(demo.locator('[data-protocol]:visible .criterion__detail').nth(2)).toBeVisible();
  await demo.getByRole('button', { name: 'Réinitialiser' }).click();
  await expect(demo.locator('[data-protocol]:visible .demo__count')).toContainText('1 point à vérifier');
  await expect(demo.locator('details[open]')).toHaveCount(0);
  await expect(demo).not.toContainText(/score|éligible\b/i);
});

test('démo en fenêtre : ouverte depuis l’accueil, fermée par Échap, focus rendu', async ({ page }) => {
  await page.goto('/en/');
  const trigger = page.locator('.hero [data-demo-open]');
  await trigger.click();
  const dialog = page.locator('[data-demo-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('2 items to check', { useInnerText: false });
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('partenariats : les quatre profils présélectionnent le bon sujet', async ({ page }) => {
  for (const topic of ['clinical', 'research', 'invest', 'press']) {
    await page.goto('/fr/partenariats/');
    await page.locator(`[data-topic-link="${topic}"]`).click();
    await expect(page.locator('[data-topic]')).toHaveValue(topic);
    await expect(page.locator('[data-draft]')).not.toHaveValue('');
  }
  await page.goto('/en/partnerships/');
  await page.locator('[data-topic-link="press"]').click();
  await expect(page.locator('[data-draft]')).toHaveValue(/interview with the three co-founders/);
});

test('contact : brouillon conservé, copie, aucun envoi ni mailto', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/fr/contact/');
  await expect(page.getByText('Adresse fictive de démonstration. Aucun message ne sera envoyé.').first()).toBeVisible();
  await expect(page.getByText('N’incluez aucune donnée de patient.')).toBeVisible();
  expect(await page.locator('a[href^="mailto:"]').count()).toBe(0);
  await page.locator('[data-topic]').selectOption('research');
  await page.locator('[data-draft]').fill('Brouillon modifié');
  await page.locator('[data-topic]').selectOption('press');
  await page.locator('[data-topic]').selectOption('research');
  await expect(page.locator('[data-draft]')).toHaveValue('Brouillon modifié');
  await page.reload();
  await page.locator('[data-topic]').selectOption('research');
  await expect(page.locator('[data-draft]')).toHaveValue('Brouillon modifié');
  await page.getByRole('button', { name: 'Copier le message' }).click();
  await expect(page.locator('[data-feedback]')).not.toBeEmpty();
});

test('aucune requête vers un service externe', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://localhost:4321')) external.push(r.url()); });
  for (const path of ['/fr/', '/fr/ezaria/demo/', '/fr/contact/']) await page.goto(path);
  await page.getByRole('button', { name: 'Copier le message' }).click();
  expect(external).toEqual([]);
});

test('la photo des cliniciens n’apparaît jamais sur la page équipe', async ({ page }) => {
  for (const path of ['/fr/equipe/', '/en/team/']) {
    await page.goto(path);
    expect(await page.locator('main img').count()).toBe(0);
    expect(await page.locator('img[src*="research"]').count()).toBe(0);
  }
});

test('accessibilité WCAG 2.2 AA (axe) sur toutes les pages', async ({ page }) => {
  for (const path of [...routes.fr, ...routes.en]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations.map((v) => `${path} ${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
  }
});
