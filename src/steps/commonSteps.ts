import { Given, Then, When } from '@cucumber/cucumber';
import { config } from '../support/config.ts';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

/** Pasos reutilizados por varias funcionalidades: sesión, menú, modal y notificaciones. */

Given('el usuario inició sesión', async function (this: TestContext) {
  await this.login.open();
  await this.login.login(config.user, config.password);
  await expect(this.dashboard.userName).toBeVisible();
});

When('el usuario navega a {string}', async function (this: TestContext, menuOption: string) {
  await expect(await this.dashboard.goTo(menuOption)).toHaveClass(/active/);
});

When('el usuario confirma la operación', async function (this: TestContext) {
  await this.dashboard.confirmModal();
});

When('el usuario cancela la operación', async function (this: TestContext) {
  await this.dashboard.cancelModal();
});

Then('se muestra el modal {string}', async function (this: TestContext, title: string) {
  await expect(this.dashboard.modal).toBeVisible();
  await expect(this.dashboard.modalTitle).toHaveText(title);
});

Then('el modal de confirmación se cierra', async function (this: TestContext) {
  await expect(this.dashboard.modal).toBeHidden();
});

Then('se muestra el mensaje {string}', async function (this: TestContext, message: string) {
  await expect(this.dashboard.toast).toContainText(message);
});
