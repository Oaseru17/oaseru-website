import { test, expect } from '@playwright/test';

test.describe('Responsive, Mobile (375px)', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('home page renders properly on mobile', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Precious Oaseru Osaro');
    await expect(page.locator('text=Take the Audit')).toBeVisible();
  });

  test('quiz buttons are thumb-friendly (min 44px)', async ({ page }) => {
    await page.goto('/audit/quiz');
    const buttons = page.locator('button').filter({ hasText: /\w{10,}/ });
    const count = await buttons.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < Math.min(count, 3); i++) {
      const box = await buttons.nth(i).boundingBox();
      expect(box).not.toBeNull();
      if (box) {
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test('blog cards stack to single column', async ({ page }) => {
    await page.goto('/blog');
    const articles = page.locator('article');
    const count = await articles.count();
    expect(count).toBeGreaterThan(0);

    if (count >= 2) {
      const box1 = await articles.nth(0).boundingBox();
      const box2 = await articles.nth(1).boundingBox();
      if (box1 && box2) {
        expect(box2.y).toBeGreaterThan(box1.y);
      }
    }
  });

  test('codable join page has large touch targets on mobile', async ({ page }) => {
    await page.goto('/codable/join');
    const input = page.locator('input[placeholder="Enter your name"]');
    const box = await input.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.height).toBeGreaterThanOrEqual(44);
    }

    const button = page.locator('button:has-text("Audit Me")');
    const btnBox = await button.boundingBox();
    expect(btnBox).not.toBeNull();
    if (btnBox) {
      expect(btnBox.height).toBeGreaterThanOrEqual(50);
    }
  });
});
