import type { Locator, Page } from '@playwright/test';

/** Elementos compartidos por todas las vistas: menú lateral, modal de confirmación y toasts. */
export abstract class BasePage {
  protected readonly page: Page;
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly modalBody: Locator;
  readonly toast: Locator;

  constructor(page: Page) {
    this.page = page;
    this.modal = page.locator('#modal.show');
    this.modalTitle = page.locator('#modal-title');
    this.modalBody = page.locator('#modal-body');
    this.toast = page.locator('#toast-container .toast-message').last();
  }

  /** Navega desde el menú lateral y devuelve la sección mostrada. */
  async goTo(menuOption: string): Promise<Locator> {
    const item = this.page.locator('.menu-item').filter({ hasText: menuOption });
    const view = await item.getAttribute('data-view');
    await item.click();
    return this.page.locator(`#${view}-section`);
  }

  async confirmModal() {
    await this.modal.getByRole('button', { name: 'Confirmar' }).click();
  }

  async cancelModal() {
    await this.modal.getByRole('button', { name: 'Cancelar' }).click();
  }

  /** Selecciona la opción cuyo texto contiene `text` (las etiquetas incluyen saldos dinámicos). */
  protected async selectByText(select: Locator, text: string) {
    const value = await select.locator('option').filter({ hasText: text }).first().getAttribute('value');
    await select.selectOption(value);
  }

  /** Validación nativa del navegador (min, max, required). */
  protected isValid(input: Locator): Promise<boolean> {
    return input.evaluate((e: HTMLInputElement) => e.checkValidity());
  }
}
