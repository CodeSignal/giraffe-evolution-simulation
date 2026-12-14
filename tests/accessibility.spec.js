import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
