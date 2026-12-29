import { Then, When } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

When('el usuario selecciona el servicio {string}', async function (this: TestContext, service: string) {
  await this.services.selectService(service);
});

When('el usuario paga el servicio {string} desde {string}', async function (this: TestContext, service: string, account: string) {
  await this.services.selectService(service);
  await this.services.selectAccount(account);
  await this.services.submit();
});

When(
  'el usuario paga el servicio {string} desde {string} por {string}',
  async function (this: TestContext, service: string, account: string, amount: string) {
    await this.services.selectService(service);
    await this.services.fillAmount(amount);
    await this.services.selectAccount(account);
    await this.services.submit();
  },
);

Then(
  'se muestra el detalle del servicio {string} de {string} con monto sugerido {string}',
  async function (this: TestContext, service: string, company: string, amount: string) {
    await expect(this.services.details).toBeVisible();
    await expect(this.services.serviceName).toHaveText(service);
    await expect(this.services.company).toHaveText(company);
    await expect(this.services.amount).toHaveValue(amount);
  },
);

Then('se muestra la confirmación del pago', async function (this: TestContext) {
  await expect(this.services.success).toContainText('¡Pago Finalizado con éxito!');
});

Then('el usuario puede descargar el comprobante {string}', async function (this: TestContext, filePrefix: string) {
  const fileName = (await this.services.downloadReceipt()).suggestedFilename();
  expect(fileName.startsWith(filePrefix) && fileName.endsWith('.pdf'), fileName).toBe(true);
});

Then('se muestra el error de pago {string}', async function (this: TestContext, message: string) {
  await expect(this.services.error).toContainText(message);
});
