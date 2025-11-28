const { test, expect } = require('@playwright/test');

test('homepage loads and has navigation', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playground/);
  await expect(page.locator('text=About')).toBeVisible();
});

test('about link navigates to about page', async ({ page }) => {
  await page.goto('/');
  await page.click('text=About');
  await expect(page).toHaveURL(/about/);
  await expect(page.locator('h1')).toContainText('About');
});

test('form submit shows thanks', async ({ page }) => {
  await page.goto('/form.html');
  await page.fill('input[name="name"]', 'Alice');
  await page.click('button[type="submit"]');
  await expect(page.locator('text=Thanks')).toBeVisible();
});
