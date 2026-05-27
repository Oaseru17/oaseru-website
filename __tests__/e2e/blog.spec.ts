import { test, expect } from '@playwright/test';
import blogs from '../../data/blogs.json';

const publishedCount = blogs.filter((p) => p.published).length;

test.describe('Blog', () => {
  test('blog listing shows all published posts', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.locator('article')).toHaveCount(publishedCount);
  });

  test('tag filtering works', async ({ page }) => {
    await page.goto('/blog');
    await page.getByRole('button', { name: 'SECURITY' }).click();
    await expect(page.locator('article')).toHaveCount(1);
    await expect(page.locator('article')).toContainText('Passkey');
  });

  test('individual blog post loads,developers-rights', async ({ page }) => {
    await page.goto('/blog/developers-rights');
    await expect(page.locator('h1')).toContainText('Rights');
    await expect(page.getByText('December 2025')).toBeVisible();
  });

  test('individual blog post loads,1500-minutes', async ({ page }) => {
    await page.goto('/blog/1500-minutes');
    await expect(page.locator('h1')).toContainText('1,500 minutes');
  });

  test('individual blog post loads,mobile-passkey-overview', async ({ page }) => {
    await page.goto('/blog/mobile-passkey-overview');
    await expect(page.locator('h1')).toContainText('Passkey');
  });

  test('blog post has next posts section', async ({ page }) => {
    await page.goto('/blog/developers-rights');
    await expect(page.getByText('NEXT POSTS')).toBeVisible();
  });
});
