import { test, expect } from '@playwright/test';

test.describe('Public Audit Flow', () => {
  test('/audit shows two paths ,web quiz and download skill', async ({ page }) => {
    await page.goto('/audit');
    await expect(page.getByRole('link', { name: 'Audit Me on the Web' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download Audit Skill' })).toBeVisible();
  });

  test('start quiz ,first question renders', async ({ page }) => {
    await page.goto('/audit/quiz');
    await expect(page.getByText('Question 1 of 10')).toBeVisible();
    await expect(page.getByText('How do you give AI context')).toBeVisible();
  });

  test('answer all 10 questions ,results page shows score', async ({ page }) => {
    await page.goto('/audit/quiz');

    for (let i = 0; i < 10; i++) {
      await expect(page.getByText(`Question ${i + 1} of 10`)).toBeVisible();
      const buttons = page.locator('button.w-full');
      await buttons.first().click();
      await page.waitForTimeout(600);
    }

    await expect(page).toHaveURL(/\/audit\/quiz\/results/);
    await expect(page.getByText('out of 900')).toBeVisible();
  });

  test('results page shows score gauge, level badge, and category chart', async ({ page }) => {
    const answers: Record<number, number> = {};
    for (let i = 1; i <= 10; i++) answers[i] = 50;
    const encoded = Buffer.from(JSON.stringify(answers)).toString('base64');

    await page.goto(`/audit/quiz/results?a=${encoded}`);
    await expect(page.getByText('out of 900')).toBeVisible();
    await expect(page.getByText('Context Setup').first()).toBeVisible();
  });

  test('leaderboard page loads', async ({ page }) => {
    await page.goto('/audit/leaderboard');
    await expect(page.getByRole('heading').first()).toBeVisible();
  });
});
