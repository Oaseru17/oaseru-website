import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('home page loads with title, bio, and Audit Me CTA', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Precious Oaseru Osaro');
    await expect(page.getByRole('link', { name: 'Take the Audit' })).toBeVisible();
    await expect(page.locator('header')).toContainText('LEADERSHIP');
  });

  test('nav links work ,Blog', async ({ page }) => {
    await page.goto('/');
    await page.click('nav >> text=Blog');
    await expect(page).toHaveURL('/blog');
    await expect(page.getByRole('button', { name: 'ALL' })).toBeVisible();
  });

  test('nav links work ,Audit Me', async ({ page }) => {
    await page.goto('/');
    await page.click('nav >> text=Audit Me');
    await expect(page).toHaveURL('/audit');
    await expect(page.getByRole('heading', { name: 'Agentic Engineering Audit' })).toBeVisible();
  });

  test('nav links work ,Tools', async ({ page }) => {
    await page.goto('/');
    await page.click('nav >> text=Tools');
    await expect(page).toHaveURL('/tools');
    await expect(page.getByRole('heading', { name: 'Audit Your Agentic Skills' })).toBeVisible();
  });

  test('codable page accessible via direct URL (not in nav)', async ({ page }) => {
    await page.goto('/codable');
    await expect(page.getByRole('heading').first()).toBeVisible();
    const nav = page.locator('nav');
    await expect(nav.locator('text=Codable')).not.toBeVisible();
  });

  test('footer renders with profile info', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('footer')).toContainText('Oaseru Johnson');
    await expect(page.locator('footer')).toContainText('Mentorship');
  });
});
