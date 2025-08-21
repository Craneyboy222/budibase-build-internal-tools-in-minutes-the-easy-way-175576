import { test, expect } from '@playwright/test';

test.describe('User Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'adminpassword');
    await page.click('button[type="submit"]');
    await page.goto('/users');
  });

  test('should display a list of users', async ({ page }) => {
    const users = page.locator('.user-list-item');
    await expect(users).toHaveCountGreaterThan(0);
  });

  test('should allow assigning roles to users', async ({ page }) => {
    await page.click('.user-list-item:first-child .assign-role-btn');
    await page.selectOption('select[name="role"]', 'manager');
    await page.click('.save-btn');
    await expect(page.locator('.user-list-item:first-child .role')).toContainText('manager');
  });
});