import { test, expect } from '@playwright/test';

test('server error during login keeps the user on login', async ({ page }) => {
  await page.goto('/login');
  await page.route('**/*', route =>
    route.request().method() === 'POST' ? route.fulfill({ status: 500 }) : route.continue());
  await page.getByPlaceholder('Enter your username').fill('sampleuser');
  await page.getByPlaceholder('Enter your password').fill('Sample123!');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByText('Welcome Back')).toBeVisible();
});