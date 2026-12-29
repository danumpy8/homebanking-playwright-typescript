import type { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

const ACCOUNT_KEYS: Record<string, string> = {
  'Cuenta Corriente': 'checking',
  'Caja de Ahorro': 'savings',
  'Tarjeta de Crédito': 'credit',
};

export class DashboardPage extends BasePage {
  private readonly logoutButton: Locator;
  private readonly resetButton: Locator;
  readonly userName: Locator;
  readonly transactions: Locator;

  constructor(page: Page) {
    super(page);
    this.logoutButton = page.locator('.navbar').getByRole('button', { name: 'Salir' });
    this.resetButton = page.locator('#dashboard-section').getByRole('button', { name: 'Restablecer Saldos' });
    this.userName = page.locator('#user-name');
    this.transactions = page.locator('#recent-transactions .transaction-item');
  }

  async logout() {
    await this.logoutButton.click();
  }

  async resetBalances() {
    await this.resetButton.click();
  }

  balance(accountName: string): Locator {
    return this.page.locator(`[data-balance='${ACCOUNT_KEYS[accountName]}'] .balance-amount`);
  }

  async toggleBalance(accountName: string) {
    await this.page.locator(`.toggle-balance[data-account='${ACCOUNT_KEYS[accountName]}']`).click();
  }
}
