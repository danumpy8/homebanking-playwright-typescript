/** Configuración de la suite; las variables de entorno tienen prioridad. */
const env = process.env;

export const config = {
  baseUrl: env.BASE_URL ?? 'https://homebanking-demo-tests.netlify.app/',
  /** chromium | firefox | webkit */
  browser: env.BROWSER ?? 'chromium',
  headless: env.HEADLESS !== 'false',
  timeoutMs: 15_000,
  user: 'demo',
  password: 'demo123',
};
