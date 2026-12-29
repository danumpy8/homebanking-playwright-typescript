import { Then, When } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

When(
  'el usuario simula un plazo fijo de {string} a {string} días',
  async function (this: TestContext, amount: string, days: string) {
    await this.deposit.fillAmount(amount);
    await this.deposit.selectTerm(days);
  },
);

When(
  'el usuario constituye un plazo fijo desde {string} por {string} a {string} días',
  async function (this: TestContext, account: string, amount: string, days: string) {
    await this.deposit.selectSource(account);
    await this.deposit.fillAmount(amount);
    await this.deposit.selectTerm(days);
    await this.deposit.submit();
  },
);

When('el usuario cancela el plazo fijo de {string}', async function (this: TestContext, amount: string) {
  await this.deposit.cancelDeposit(amount);
});

Then(
  'el interés estimado es {string} y el total al vencimiento {string}',
  async function (this: TestContext, interest: string, total: string) {
    await expect(this.deposit.estimatedInterest).toContainText(interest);
    await expect(this.deposit.totalMaturity).toContainText(total);
  },
);

Then('se lista un plazo fijo activo de {string}', async function (this: TestContext, amount: string) {
  await expect(this.deposit.depositByAmount(amount)).toHaveCount(1);
});

Then('ya no se lista el plazo fijo de {string}', async function (this: TestContext, amount: string) {
  await expect(this.deposit.depositByAmount(amount)).toHaveCount(0);
});

Then('se muestra el error de plazo fijo {string}', async function (this: TestContext, message: string) {
  await expect(this.deposit.error).toContainText(message);
});

Then('el monto del plazo fijo es inválido', async function (this: TestContext) {
  expect(await this.deposit.isAmountValid()).toBe(false);
  await expect(this.deposit.modal).toBeHidden();
});
