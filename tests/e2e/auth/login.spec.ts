import { test, expect } from '../../fixtures';

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('login page shows the sign-in form', async ({ loginPage }) => {
  await expect(loginPage.heading()).toBeVisible();
  await expect(loginPage.username()).toBeVisible();
  await expect(loginPage.password()).toBeVisible();
  await expect(loginPage.loginButton()).toBeVisible();
});

test('fields are empty on first load', async ({ loginPage }) => {
  await expect(loginPage.username()).toHaveValue('');
  await expect(loginPage.password()).toHaveValue('');
});

test('password is masked while typing', async ({ loginPage }) => {
  await loginPage.password().fill('sample123');
  await expect(loginPage.password()).toHaveAttribute('type', 'password');
});

test('username field keeps the typed value', async ({ loginPage }) => {
  await loginPage.username().fill('sampleuser');
  await expect(loginPage.username()).toHaveValue('sampleuser');
});

test('remember me is unchecked by default', async ({ loginPage }) => {
  await expect(loginPage.rememberMe()).not.toBeChecked();
});

test('remember me can be checked', async ({ page, loginPage }) => {
  await page.getByText('Remember me').click();
  await expect(loginPage.rememberMe()).toBeChecked();
});

test('sign up link leaves the login page', async ({ page, loginPage }) => {
  await loginPage.signUp().click();
  await expect(page).not.toHaveURL(/\/login$/);
});

test('forgot password link leaves the login page', async ({ page, loginPage }) => {
  await loginPage.forgotPassword().click();
  await expect(page).not.toHaveURL(/\/login$/);
});

test('empty submit stays on login', async ({ page, loginPage }) => {
  await loginPage.loginButton().click();
  await expect(page).toHaveURL(/\/login/);
  await expect(loginPage.heading()).toBeVisible();
});

test('username without password stays on login', async ({ page, loginPage }) => {
  await loginPage.username().fill('sampleuser');
  await loginPage.loginButton().click();
  await expect(page).toHaveURL(/\/login/);
});

test('password without username stays on login', async ({ page, loginPage }) => {
  await loginPage.password().fill('sample123');
  await loginPage.loginButton().click();
  await expect(page).toHaveURL(/\/login/);
});

test('unknown account cannot log in', async ({ page, loginPage }) => {
  await loginPage.username().fill('no_such_user_123');
  await loginPage.password().fill('WrongPass123!');
  await loginPage.loginButton().click();
  await expect(page).toHaveURL(/\/login/);
});

for (const [device, width, height] of [
  ['mobile', 390, 844],
  ['tablet', 768, 1024],
  ['desktop', 1366, 768],
] as const) {
  test(`login form is usable on ${device}`, async ({ page, loginPage }) => {
    await page.setViewportSize({ width, height });
    await expect(loginPage.username()).toBeVisible();
    await expect(loginPage.password()).toBeVisible();
    await expect(loginPage.loginButton()).toBeVisible();
  });
}

test('browser tab shows the login title', async ({ page }) => {
    await expect(page).toHaveTitle('EcoRoute AI | Login');
  });
  
  test('login page shows the EcoRoute brand name', async ({ page }) => {
    await expect(page.getByText('EcoRoute AI', { exact: true }).first()).toBeVisible();
  });
  
  test('login page explains what the app is for', async ({ page }) => {
    await expect(page.getByText('Log in to manage waste collection')).toBeVisible();
  });
  
  test('remember me can be unchecked again', async ({ page, loginPage }) => {
    await page.getByText('Remember me').click();
    await page.getByText('Remember me').click();
    await expect(loginPage.rememberMe()).not.toBeChecked();
  });
  
  test('reload clears a typed password', async ({ page, loginPage }) => {
    await loginPage.password().fill('sample123');
    await page.reload();
    await expect(loginPage.password()).toHaveValue('');
  });
  
  test('back button returns from sign up to login', async ({ page, loginPage }) => {
    await loginPage.signUp().click();
    await expect(page).not.toHaveURL(/\/login$/);
    await page.goBack();
    await expect(loginPage.heading()).toBeVisible();
  });
  
  test('pressing Enter with an unknown account stays on login', async ({ page, loginPage }) => {
    await loginPage.username().fill('no_such_user_123');
    await loginPage.password().fill('WrongPass123!');
    await loginPage.password().press('Enter');
    await expect(page).toHaveURL(/\/login/);
  });