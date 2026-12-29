import { Given, Then, When } from '@cucumber/cucumber';
import { config } from '../support/config.ts';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

Given('el usuario está en la página de login', async function (this: TestContext) {
  await this.login.open();
});

When('el usuario ingresa con las credenciales válidas', async function (this: TestContext) {
  await this.login.login(config.user, config.password);
});

When('el usuario ingresa con las credenciales válidas recordando la sesión', async function (this: TestContext) {
  await this.login.checkRememberMe();
  await this.login.login(config.user, config.password);
});

When(
  'el usuario ingresa con usuario {string} y contraseña {string}',
  async function (this: TestContext, user: string, password: string) {
    await this.login.login(user, password);
  },
);

When(
  'el usuario ingresa {int} veces con usuario {string} y contraseña {string}',
  async function (this: TestContext, times: number, user: string, password: string) {
    for (let i = 0; i < times; i++) {
      await this.login.login(user, password);
    }
  },
);

When('el usuario recarga la página', async function (this: TestContext) {
  await this.login.reload();
});

When('el usuario cierra sesión', async function (this: TestContext) {
  await this.dashboard.logout();
  await this.dashboard.confirmModal();
});

Then('el usuario accede al home banking como {string}', async function (this: TestContext, name: string) {
  await expect(this.dashboard.userName).toHaveText(name);
});

Then('se muestra el error de login {string}', async function (this: TestContext, message: string) {
  await expect(this.login.error).toContainText(message);
});

Then('se muestra la página de login', async function (this: TestContext) {
  await expect(this.login.view).toHaveClass(/active/);
});
