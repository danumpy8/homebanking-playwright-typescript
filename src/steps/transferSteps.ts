import { Then, When } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

const OWN_ACCOUNTS = 'Entre mis cuentas';

When(
  'el usuario completa una transferencia {string} desde {string} hacia {string} por {string}',
  async function (this: TestContext, type: string, source: string, destination: string, amount: string) {
    await this.transfer.selectType(type);
    await this.transfer.selectSource(source);
    if (type === OWN_ACCOUNTS) {
      await this.transfer.selectOwnDestination(destination);
    } else {
      await this.transfer.fillThirdPartyDestination(destination);
    }
    await this.transfer.fillAmount(amount);
    await this.transfer.submit();
  },
);

Then('el resumen de confirmación incluye {string}', async function (this: TestContext, text: string) {
  await expect(this.transfer.modalBody).toContainText(text);
});

Then('se muestra el error de transferencia {string}', async function (this: TestContext, message: string) {
  await expect(this.transfer.error).toContainText(message);
});
