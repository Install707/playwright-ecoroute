import { test as setup } from '@playwright/test';

setup('log in once and save the session', async ({ page }) => {
  await page.goto('/login');
  await page.getByPlaceholder('Enter your username').fill(process.env.TEST_USERNAME!);
  await page.getByPlaceholder('Enter your password').fill(process.env.TEST_PASSWORD!);
  await page.getByRole('button', { name: 'Log In' }).click();

  const start = page.getByRole('button', { name: 'Get Started' });
  const heading = page.getByText('Choose Talamban Collection Areas');
  await start.or(heading).first().waitFor();

  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});