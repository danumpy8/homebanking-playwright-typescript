import { chromium, firefox, webkit, type Browser } from '@playwright/test';
import { config } from './config.ts';

/** Abre el navegador configurado. Cada worker de Cucumber abre el suyo (ver hooks.ts). */
export function launchBrowser(): Promise<Browser> {
  const options = { headless: config.headless };
  switch (config.browser) {
    case 'firefox':
      return firefox.launch(options);
    case 'webkit':
      return webkit.launch(options);
    default:
      return chromium.launch(options);
  }
}
