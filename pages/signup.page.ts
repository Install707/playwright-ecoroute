import { type Page } from '@playwright/test';

export class SignupPage {
  constructor(private readonly page: Page) {}

  heading = () => this.page.getByText('Create an account');
  // The inputs are picked by their order on the form
  fullName = () => this.page.locator('input').nth(0);
  email = () => this.page.locator('input').nth(1);
  username = () => this.page.locator('input').nth(2);
  password = () => this.page.locator('input').nth(3);
  confirmPassword = () => this.page.locator('input').nth(4);
  terms = () => this.page.getByRole('checkbox');
  logIn = () => this.page.getByText('Log In', { exact: true });

  async goto() {
    await this.page.goto('/login');
    await this.page.getByText('Sign up').click();
    await this.heading().waitFor();
  }
}