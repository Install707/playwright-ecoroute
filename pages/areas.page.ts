import { type Page } from '@playwright/test';

export class AreasPage {
  constructor(private readonly page: Page) {}

  heading = () => this.page.getByText('Choose Talamban Collection Areas');
  search = () => this.page.getByPlaceholder('Search collection areas...');
  area = (name: string) => this.page.getByText(name, { exact: true }).first();
  count = (n: number) => this.page.getByText(`${n} / 17 selected`);
  selectAll = () => this.page.getByText('Select All', { exact: true });
  clear = () => this.page.getByText('Clear', { exact: true });
  continueButton = () => this.page.getByRole('button', { name: 'Continue' });
  logout = () => this.page.getByRole('button', { name: 'Logout' });

  async open() {
    await this.page.goto('/');
    const start = this.page.getByRole('button', { name: 'Get Started' });
    await start.or(this.heading()).first().waitFor();
    if (await start.isVisible()) await start.click();
    await this.heading().waitFor();
  }
}