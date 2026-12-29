import type { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class ClientDataPage extends BasePage {
  readonly accounts: Locator;
  readonly cards: Locator;

  constructor(page: Page) {
    super(page);
    this.accounts = page.locator('#client-accounts-list .account-info');
    this.cards = page.locator('#client-cards-list .card-info');
  }

  /** @param field name | dni | email | phone | address (sufijo del id client-*) */
  field(field: string): Locator {
    return this.page.locator(`#client-${field}`);
  }
}
