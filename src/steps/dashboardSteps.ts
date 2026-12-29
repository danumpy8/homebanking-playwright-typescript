import { Then, When } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

When('el usuario oculta el saldo de {string}', async function (this: TestContext, account: string) {
  await this.dashboard.toggleBalance(account);
});

When('el usuario restablece los saldos', async function (this: TestContext) {
  await this.dashboard.resetBalances();
});

Then('el saldo de {string} es {string}', async function (this: TestContext, account: string, amount: string) {
  await expect(this.dashboard.balance(account)).toContainText(amount);
});

Then('el saldo de {string} está oculto', async function (this: TestContext, account: string) {
  await expect(this.dashboard.balance(account)).toHaveClass(/hidden-balance/);
});

Then('se listan {int} movimientos recientes', async function (this: TestContext, count: number) {
  await expect(this.dashboard.transactions).toHaveCount(count);
});
