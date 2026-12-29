# Home Banking – Playwright + TypeScript

Las mismas pruebas E2E de <https://homebanking-demo-tests.netlify.app/> que el proyecto de Playwright + Java, hechas con **TypeScript · Node 22.18+ · Playwright · Cucumber (Gherkin: palabras clave en inglés, pasos en español) · Page Object Model · Allure**.

## Ejecutar

```powershell
npm install                      # solo la primera vez
npm run browsers                 # descarga los navegadores de Playwright, solo la primera vez
npm test                         # toda la suite, 4 workers, sin ventana
npm test -- --tags "@smoke"      # por tags
npm run report                   # genera el reporte en allure-report
npm run report:open              # lo abre
npm run typecheck                # revisa los tipos, sin ejecutar pruebas
```

Para cambiar el navegador o ver la ventana, en PowerShell:

```powershell
$env:BROWSER="firefox"; $env:HEADLESS="false"; npm test
```

Los valores quedan activos en esa terminal; ábrela de nuevo para volver a los normales.

## Estructura

```
features/                 # Gherkin
cucumber.mjs              # rutas, paralelismo y reportes (junit-platform.properties en Java)
package.json              # librerías y comandos (build.gradle en Java)
src
├── support/
│   ├── config.ts         # URL, navegador, tiempos
│   ├── browserManager.ts # abre el navegador
│   ├── testContext.ts    # sesión, pestaña y páginas de un escenario
│   ├── hooks.ts          # apertura, screenshot si falla y cierre
│   └── expect.ts         # comprobaciones con el tiempo configurado
├── pages/                # localizadores + acciones
└── steps/                # frases de los .feature
```

## Qué cambia respecto a Playwright + Java

Los `.feature` son idénticos y los localizadores casi iguales. Cambia lo de abajo:

| Tema | Playwright + Java | Aquí |
|---|---|---|
| Acciones | `button.click()` | `await button.click()`: son asíncronas |
| Opciones | `new Locator.GetByRoleOptions().setName("X")` | `{ name: 'X' }` |
| Compartir páginas entre steps | PicoContainer, por constructor | `this`, el `TestContext` que entrega Cucumber |
| Steps | Métodos de una clase con `@When` | Llamadas a `When('...', function)` |
| Paralelismo | Hilos + `ThreadLocal` | Workers separados: no hace falta `ThreadLocal` |
| Comprobaciones | `assertThat(x).isVisible()` | `await expect(x).toBeVisible()` |
| Exponer un elemento al step | Método `error()` | Propiedad `readonly error` |
| Traducir cuentas | `Map.of(...)` | Objeto `{ clave: valor }` |
| Ejecutar | Se compila y corre en la JVM | Node ejecuta los `.ts` directamente |

Los steps usan `function` y no `=>`, porque una función flecha no recibe el `this` de Cucumber.

Playwright para TypeScript también tiene su propio ejecutor (`npx playwright test`), sin Cucumber. Aquí se usa Cucumber para que los tres proyectos sean comparables.
