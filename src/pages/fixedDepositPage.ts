import type { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class FixedDepositPage extends BasePage {
  private readonly source: Locator;
  private readonly amount: Locator;
  private readonly term: Locator;
  private readonly submitButton: Locator;
  private readonly activeDeposits: Locator;
  readonly estimatedInterest: Locator;
  readonly totalMaturity: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    const form = page.locator('#fixed-deposit-form');
    this.source = form.getByLabel('Cuenta origen');
    this.amount = form.getByLabel('Monto a invertir');
    this.term = form.getByLabel('Plazo');
    this.submitButton = form.getByRole('button', { name: 'Crear Plazo Fijo' });
    this.activeDeposits = page.locator('#active-deposits-list .deposit-item');
    this.estimatedInterest = page.locator('#estimated-interest');
    this.totalMaturity = page.locator('#total-maturity');
    this.error = page.locator('#deposit-error');
  }

  async selectSource(account: string) {
    await this.selectByText(this.source, account);
  }

  async fillAmount(value: string) {
    await this.amount.fill(value);
  }

  /** @param days 30 | 60 | 90 | 180 | 360 */
  async selectTerm(days: string) {
    await this.term.selectOption(days);
  }

  async submit() {
    await this.submitButton.click();
  }

  /** Plazo fijo activo cuyo monto (sin interés) es `amount`, p.ej. "5.432,00". */
  depositByAmount(amount: string): Locator {
    return this.activeDeposits.filter({ has: this.page.locator('.deposit-amount-display', { hasText: amount }) });
  }

  async cancelDeposit(amount: string) {
    await this.depositByAmount(amount).getByRole('button', { name: 'Cancelar' }).click();
  }

  isAmountValid(): Promise<boolean> {
    return this.isValid(this.amount);
  }
}
