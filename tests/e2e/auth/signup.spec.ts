import { test, expect } from '@playwright/test';
import { SignupPage } from '../../../pages/signup.page';

let signup: SignupPage;

test.beforeEach(async ({ page }) => {
  signup = new SignupPage(page);
  await signup.goto();
});

test('sign up page shows its heading', async () => {
  await expect(signup.heading()).toBeVisible();
});

for (const label of ['Full Name', 'Email Address', 'Confirm Password']) {
  test(`sign up page shows the ${label} field`, async ({ page }) => {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  });
}

test('terms are unchecked by default', async () => {
  await expect(signup.terms()).not.toBeChecked();
});

test('new password is masked', async () => {
  await signup.password().fill('Sample123!');
  await expect(signup.password()).toHaveAttribute('type', 'password');
});

test('confirm password is masked', async () => {
  await signup.confirmPassword().fill('Sample123!');
  await expect(signup.confirmPassword()).toHaveAttribute('type', 'password');
});

test('email field accepts typed text', async () => {
  await signup.email().fill('test@example.com');
  await expect(signup.email()).toHaveValue('test@example.com');
});

test('pressing Enter on an empty form stays on sign up', async () => {
  await signup.fullName().press('Enter');
  await expect(signup.heading()).toBeVisible();
});

test('log in link returns to the login page', async ({ page }) => {
  await signup.logIn().click();
  await expect(page.getByText('Welcome Back')).toBeVisible();
});