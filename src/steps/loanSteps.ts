import { Then, When } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

When(
  'el usuario solicita un préstamo de {string} en {string} cuotas acreditado en {string}',
  async function (this: TestContext, amount: string, installments: string, account: string) {
    await this.loan.selectDestination(account);
    await this.loan.fillAmount(amount);
    await this.loan.selectInstallments(installments);
    await this.loan.submit();
  },
);

When('el usuario elige {string} en el préstamo de {string}', async function (this: TestContext, action: string, amount: string) {
  await this.loan.clickOnLoan(amount, action);
});

Then('se lista un préstamo activo de {string}', async function (this: TestContext, amount: string) {
  await expect(this.loan.loanByAmount(amount)).toHaveCount(1);
});

Then('ya no se lista el préstamo de {string}', async function (this: TestContext, amount: string) {
  await expect(this.loan.loanByAmount(amount)).toHaveCount(0);
});

Then('el monto del préstamo es inválido', async function (this: TestContext) {
  expect(await this.loan.isAmountValid()).toBe(false);
  await expect(this.loan.modal).toBeHidden();
});
