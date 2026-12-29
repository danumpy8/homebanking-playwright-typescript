import type { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class CardsPage extends BasePage {
  private readonly account: Locator;
  readonly generateButton: Locator;
  readonly cards: Locator;
  readonly cardStatus: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    super(page);
    const section = page.locator('#cards-section');
    this.account = section.getByLabel('Sincronizar con cuenta');
    this.generateButton = section.getByRole('button', { name: 'Generar Nueva Tarjeta' });
    this.cards = page.locator('#virtual-cards-list .premium-virtual-card');
    this.cardStatus = this.cards.first().locator('.card-status-badge');
    this.emptyState = page.locator('#virtual-cards-list .empty-state');
  }

  async selectAccount(accountName: string) {
    await this.selectByText(this.account, accountName);
  }

  async generate() {
    await this.generateButton.click();
  }

  async deleteFirstCard() {
    await this.cards.first().getByRole('button', { name: 'Eliminar' }).click();
  }
}
