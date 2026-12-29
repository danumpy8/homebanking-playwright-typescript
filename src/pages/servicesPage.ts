import type { Download, Locator, Page } from '@playwright/test';
import { BasePage } from './basePage.ts';

export class ServicesPage extends BasePage {
  private readonly service: Locator;
  private readonly account: Locator;
  private readonly submitButton: Locator;
  private readonly receiptButton: Locator;
  readonly amount: Locator;
  readonly details: Locator;
  readonly serviceName: Locator;
  readonly company: Locator;
  readonly error: Locator;
  readonly success: Locator;

  constructor(page: Page) {
    super(page);
    const form = page.locator('#service-payment-form');
    this.service = form.getByLabel('Selecciona el Servicio');
    this.account = form.getByLabel('Cuenta a Debitar');
    this.amount = form.getByLabel('Monto a Pagar');
    this.submitButton = form.getByRole('button', { name: 'Pagar Servicio' });
    this.details = page.locator('#service-details');
    this.serviceName = page.locator('#service-name-display');
    this.company = page.locator('#service-company-display');
    this.error = page.locator('#service-error');
    this.success = page.locator('.payment-success-msg');
    this.receiptButton = this.success.getByRole('button', { name: 'Descargar Comprobante PDF' });
  }

  async selectService(name: string) {
    await this.selectByText(this.service, name);
  }

  async selectAccount(accountName: string) {
    await this.selectByText(this.account, accountName);
  }

  async fillAmount(value: string) {
    await this.amount.fill(value);
  }

  async submit() {
    await this.submitButton.click();
  }

  /** Empieza a escuchar antes del clic para no perder la descarga. */
  async downloadReceipt(): Promise<Download> {
    const [download] = await Promise.all([this.page.waitForEvent('download'), this.receiptButton.click()]);
    return download;
  }
}
