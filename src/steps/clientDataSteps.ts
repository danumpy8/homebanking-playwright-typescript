import { type DataTable, Then } from '@cucumber/cucumber';
import { expect } from '../support/expect.ts';
import type { TestContext } from '../support/testContext.ts';

const FIELDS: Record<string, string> = {
  Nombre: 'name',
  DNI: 'dni',
  Email: 'email',
  Teléfono: 'phone',
  Dirección: 'address',
};

Then('se muestran los datos personales:', async function (this: TestContext, table: DataTable) {
  for (const [label, value] of Object.entries(table.rowsHash())) {
    await expect(this.clientData.field(FIELDS[label])).toHaveText(value);
  }
});

Then('se listan {int} cuentas y {int} tarjetas', async function (this: TestContext, accounts: number, cards: number) {
  await expect(this.clientData.accounts).toHaveCount(accounts);
  await expect(this.clientData.cards).toHaveCount(cards);
});
