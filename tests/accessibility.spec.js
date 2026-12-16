import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { messages } from '../client/i18n.js';

test('Spanish catalog covers every English UI key', () => {
  expect(Object.keys(messages.es).sort()).toEqual(Object.keys(messages.en).sort());
});

test('browser language translates static and dynamic UI text', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'es-ES' });
  const page = await context.newPage();
  await page.goto('/?unit=1');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Simulación de algoritmos evolutivos de CodeSignal');
  await expect(page.getByText('Selecciona una jirafa', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /jirafas alimentándose/i }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('status')).toContainText(/aptitud/i);
  await context.close();
});

test('launch locale overrides browser language and unsupported locales fall back', async ({ page }) => {
  await page.goto('/?unit=2&locale=es');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('#scene-title')).toHaveText('Elegir progenitores');
  await expect(page.getByRole('status')).toContainText('Gana la jirafa');
  await page.goto('/?unit=2&locale=fr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#scene-title')).toHaveText('Select parents');
});

for (const [unit, expected] of [
  [1, /select a giraffe/i],
  [2, /three giraffes compete/i],
  [3, /offspring inherits/i],
  [4, /inherited neck length/i],
  [5, /across generations/i]
]) {
  test(`help explains unit ${unit} and closes with Escape`, async ({ page }) => {
    await page.goto(`/?unit=${unit}`);
    const help = page.getByRole('button', { name: 'Help' });
    await help.click();
    const dialog = page.getByRole('dialog', { name: 'How to use this view' });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('#help-mode-help')).toContainText(expected);
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(help).toBeFocused();
  });
}

test('Spanish help is translated and accessible', async ({ page }) => {
  await page.goto('/?unit=3&locale=es');
  await page.getByRole('button', { name: 'Ayuda' }).click();
  const dialog = page.getByRole('dialog', { name: 'Cómo usar esta vista' });
  await expect(dialog).toContainText('La cría hereda');
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(audit.violations).toEqual([]);
});

for (let unit = 1; unit <= 5; unit += 1) {
  test(`unit ${unit} has no detectable WCAG A/AA violations`, async ({ page }) => {
    await page.goto(`/?unit=${unit}`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('CodeSignal Evolutionary Algorithm Simulation');
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
  });
}

test('fitness canvas is operable with keyboard and announces the result', async ({ page }) => {
  await page.goto('/?unit=1');
  const scene = page.getByRole('button', { name: /giraffes feeding/i });
  await scene.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('status')).toContainText(/fitness/i);
  await expect(page.getByText('Giraffe', { exact: true })).toBeVisible();
});

test('reduced motion starts paused and Next advances the herd', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?unit=5');
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('#generation-value')).toHaveText('1 / 24');
});
