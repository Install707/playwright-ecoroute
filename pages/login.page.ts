import { type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  heading = () => this.page.getByText('Welcome Back');
  username = () => this.page.getByPlaceholder('Enter your username');
  password = () => this.page.getByPlaceholder('Enter your password');
  rememberMe = () => this.page.getByRole('checkbox');
  loginButton = () => this.page.getByRole('button', { name: 'Log In' });
  signUp = () => this.page.getByText('Sign up');
  forgotPassword = () => this.page.getByText('Forgot password?');

  async goto() {
    await this.page.goto('/login');
  }
}