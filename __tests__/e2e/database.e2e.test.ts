import { test, expect } from '@playwright/test';

test.describe('Database End-to-End Tests', () => {
  test('User can create a new project', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');

    await page.goto('/projects');
    await page.click('button#create-project');
    await page.fill('#project-name', 'New Project');
    await page.click('button#save-project');

    const projectName = await page.textContent('.project-name');
    expect(projectName).toBe('New Project');
  });

  // Add more e2e tests for other user interactions
});