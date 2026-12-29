import type { Locator, Page } from '@playwright/test';
import { config } from '../support/config.ts';
import { BasePage } from './basePage.ts';

export class LoginPage extends BasePage {
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly rememberMe: Locator;
  private readonly loginButton: Locator;
  readonly error: Locator;
  readonly view: Locator;

  constructor(page: Page) {
    super(page);
    const form = page.locator('#login-form');
    this.username = form.getByLabel('Usuario');
    this.password = form.getByLabel('Contraseña');
    this.rememberMe = form.getByLabel('Recordarme');
    this.loginButton = form.getByRole('button', { name: 'Ingresar' });
    this.error = page.locator('#login-error');
    this.view = page.locator('#login-view');
  }

  async open() {
    await this.page.goto(config.baseUrl);
  }

  async reload() {
    await this.page.reload();
  }

  async login(user: string, password: string) {
    await this.username.fill(user);
    await this.password.fill(password);
    await this.loginButton.click();
    await this.page.locator('#login-btn.loading').waitFor({ state: 'detached' });
  }

  async checkRememberMe() {
    await this.rememberMe.check();
  }
}
