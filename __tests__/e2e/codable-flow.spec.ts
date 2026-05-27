import { test, expect } from '@playwright/test';

test.describe('Codable Conference Flow', () => {
  test('/codable loads (shows Firebase notice or presenter view)', async ({ page }) => {
    await page.goto('/codable');
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('/codable/join shows username input and Audit Me button', async ({ page }) => {
    await page.goto('/codable/join');
    await expect(page.getByRole('heading', { name: 'Codable Conference' })).toBeVisible();
    await expect(page.locator('input[placeholder="Enter your name"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Audit Me' })).toBeVisible();
  });

  test('join page validates empty username', async ({ page }) => {
    await page.goto('/codable/join');
    await page.getByRole('button', { name: 'Audit Me' }).click();
    await expect(page.getByText('Please enter your name')).toBeVisible();
  });

  test('/codable/quiz redirects to join when no session', async ({ page }) => {
    await page.goto('/codable/quiz');
    await page.waitForURL(/\/codable\/join/);
    await expect(page).toHaveURL(/\/codable\/join/);
  });

  test('/codable/scoreboard loads', async ({ page }) => {
    await page.goto('/codable/scoreboard');
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('/codable/results loads with score data', async ({ page }) => {
    const answers: Record<number, number> = {};
    for (let i = 1; i <= 10; i++) answers[i] = 100;
    const encoded = Buffer.from(JSON.stringify(answers)).toString('base64');

    await page.goto(`/codable/results?a=${encoded}`);
    await expect(page.getByText('out of 900')).toBeVisible();
  });
});
