import { Then, When } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

When('el usuario genera una tarjeta virtual para {string}', async function (this: TestContext, account: string) {
  const before = await this.cards.cards.count();
  await this.cards.selectAccount(account);
  await this.cards.generate();
  await expect(this.cards.cards).toHaveCount(before + 1);
});

When('el usuario elimina la primera tarjeta', async function (this: TestContext) {
  await this.cards.deleteFirstCard();
});

Then('se muestra una tarjeta vinculada a {string}', async function (this: TestContext, accountSuffix: string) {
  await expect(this.cards.cards).toHaveCount(1);
  await expect(this.cards.cardStatus).toContainText(accountSuffix);
});

Then('se listan {int} tarjetas virtuales', async function (this: TestContext, count: number) {
  await expect(this.cards.cards).toHaveCount(count);
});

Then('no hay tarjetas virtuales', async function (this: TestContext) {
  await expect(this.cards.emptyState).toContainText('No tienes una tarjeta virtual activa');
});

Then('no se permite generar otra tarjeta', async function (this: TestContext) {
  await expect(this.cards.generateButton).toBeHidden();
});
