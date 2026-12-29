import { After, AfterAll, Before, BeforeAll, setDefaultTimeout, Status } from '@cucumber/cucumber';
import type { Browser } from '@playwright/test';
import { launchBrowser } from './browserManager.ts';
import type { TestContext } from './testContext.ts';

// Límite de un step completo; cada acción de Playwright tiene el suyo (config.timeoutMs)
setDefaultTimeout(60_000);

let browser: Browser;

// Cada worker ejecuta BeforeAll y AfterAll, así que hay un navegador por worker
BeforeAll(async () => {
  browser = await launchBrowser();
});

AfterAll(async () => {
  await browser?.close();
});

Before(async function (this: TestContext) {
  await this.open(browser);
});

/** Si el escenario falla adjunta un screenshot, que Allure muestra en el reporte. */
After(async function (this: TestContext, { pickle, result }) {
  try {
    if (result?.status === Status.FAILED) {
      const png = await this.page.screenshot({ fullPage: true });
      await this.attach(png, { mediaType: 'image/png', fileName: `Screenshot - ${pickle.name}` });
    }
  } finally {
    await this.close();
  }
});
