import { expect as playwrightExpect } from '@playwright/test';
import { config } from './config.ts';

/** El expect de Playwright con el tiempo de espera de la configuración. */
export const expect = playwrightExpect.configure({ timeout: config.timeoutMs });
