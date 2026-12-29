export default {
  paths: ['features/**/*.feature'],
  import: ['src/support/**/*.ts', 'src/steps/**/*.ts'],
  // Solo un formato puede escribir en consola; el de Allure necesita un archivo aunque no lo use
  format: ['progress', ['allure-cucumberjs/reporter', 'allure-results/reporter.log']],
  formatOptions: { resultsDir: 'allure-results' },
  parallel: 4,
};
