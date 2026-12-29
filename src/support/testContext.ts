import { setWorldConstructor, World } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { CardsPage } from '../pages/cardsPage.ts';
import { ClientDataPage } from '../pages/clientDataPage.ts';
import { DashboardPage } from '../pages/dashboardPage.ts';
import { FixedDepositPage } from '../pages/fixedDepositPage.ts';
import { LoanPage } from '../pages/loanPage.ts';
import { LoginPage } from '../pages/loginPage.ts';
import { ServicesPage } from '../pages/servicesPage.ts';
import { TransferPage } from '../pages/transferPage.ts';
import { config } from './config.ts';

/** Estado de un escenario. Cucumber crea uno nuevo por escenario y lo entrega a cada step como `this`. */
export class TestContext extends World {
  context!: BrowserContext;
  page!: Page;

  login!: LoginPage;
  dashboard!: DashboardPage;
  transfer!: TransferPage;
  deposit!: FixedDepositPage;
  loan!: LoanPage;
  services!: ServicesPage;
  cards!: CardsPage;
  clientData!: ClientDataPage;

  async open(browser: Browser) {
    this.context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    this.context.setDefaultTimeout(config.timeoutMs);
    this.page = await this.context.newPage();

    this.login = new LoginPage(this.page);
    this.dashboard = new DashboardPage(this.page);
    this.transfer = new TransferPage(this.page);
    this.deposit = new FixedDepositPage(this.page);
    this.loan = new LoanPage(this.page);
    this.services = new ServicesPage(this.page);
    this.cards = new CardsPage(this.page);
    this.clientData = new ClientDataPage(this.page);
  }

  async close() {
    await this.context?.close();
  }
}

setWorldConstructor(TestContext);
