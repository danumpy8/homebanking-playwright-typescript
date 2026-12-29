import type { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class LoanPage extends BasePage {
  private readonly destination: Locator;
  private readonly amount: Locator;
  private readonly installments: Locator;
  private readonly submitButton: Locator;
  private readonly activeLoans: Locator;

  constructor(page: Page) {
    super(page);
    const form = page.locator('#loan-form');
    this.destination = form.getByLabel('Cuenta destino');
    this.amount = form.getByLabel('Monto a solicitar');
    this.installments = form.getByLabel('Cuotas');
    this.submitButton = form.getByRole('button', { name: 'Solicitar Préstamo' });
    this.activeLoans = page.locator('#active-loans-list .deposit-item');
  }

  async selectDestination(account: string) {
    await this.selectByText(this.destination, account);
  }

  async fillAmount(value: string) {
    await this.amount.fill(value);
  }

  /** @param count 6 | 12 | 18 | 24 */
  async selectInstallments(count: string) {
    await this.installments.selectOption(count);
  }

  async submit() {
    await this.submitButton.click();
  }

  /** Préstamo activo cuyo capital es `amount`, p.ej. "12.345,00". */
  loanByAmount(amount: string): Locator {
    return this.activeLoans.filter({ has: this.page.locator('.deposit-amount-display', { hasText: amount }) });
  }

  /** @param action "Desistir" | "Pagar Total" */
  async clickOnLoan(amount: string, action: string) {
    await this.loanByAmount(amount).getByRole('button', { name: action }).click();
  }

  isAmountValid(): Promise<boolean> {
    return this.isValid(this.amount);
  }
}
