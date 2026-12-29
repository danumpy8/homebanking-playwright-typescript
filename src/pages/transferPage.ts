import type { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class TransferPage extends BasePage {
  private readonly type: Locator;
  private readonly source: Locator;
  private readonly ownDestination: Locator;
  private readonly thirdPartyDestination: Locator;
  private readonly amount: Locator;
  private readonly submitButton: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    const form = page.locator('#transfer-form');
    this.type = form.getByLabel('Tipo de transferencia');
    this.source = form.getByLabel('Cuenta origen');
    this.ownDestination = form.getByLabel('Cuenta destino');
    this.thirdPartyDestination = form.getByLabel('CBU/Alias destino');
    this.amount = form.getByLabel('Monto');
    this.submitButton = form.getByRole('button', { name: 'Transferir' });
    this.error = page.locator('#transfer-error');
  }

  /** @param label "Entre mis cuentas" | "A terceros" */
  async selectType(label: string) {
    await this.type.selectOption({ label });
  }

  async selectSource(account: string) {
    await this.selectByText(this.source, account);
  }

  async selectOwnDestination(account: string) {
    await this.selectByText(this.ownDestination, account);
  }

  async fillThirdPartyDestination(cbuOrAlias: string) {
    await this.thirdPartyDestination.fill(cbuOrAlias);
  }

  async fillAmount(value: string) {
    await this.amount.fill(value);
  }

  async submit() {
    await this.submitButton.click();
  }
}
