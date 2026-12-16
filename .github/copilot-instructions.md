# Instrucciones del Proyecto de Automatización (demo-playwright-meto)

Este proyecto utiliza **Playwright**, **TypeScript** y **`playwright-bdd`** (Cucumber/Gherkin) bajo el patrón **Page Object Model (POM)**. Sigue estrictamente estas reglas en cualquier generación, edición o revisión de código.

## 1. Arquitectura y Estructura de Carpetas
- `base/`: Configuraciones globales, `logger.ts`, `EnvironmentConfig.ts` y el singleton `TestContext.ts`.
- `bdd/features/`: Archivos `.feature` en sintaxis Gherkin escritos en **inglés**.
- `bdd/pages/`: Clases Page Object (`*page.ts`). Encapsulan todos los localizadores y acciones de UI.
- `bdd/steps/`: Definiciones de pasos (`*.step.ts`). Usan `Given`, `When`, `Then` importados desde `bdd/fixtures/`.
- `bdd/fixtures/`: Inyección de dependencias con `test.extend` de `playwright-bdd` para instanciar Page Objects y `TestContext`.
- `bdd/api/`, `bdd/database/`, `bdd/ai/`: Clientes de servicios, consultas a BD y utilidades de evaluación IA.
- `specs/`: Planes de prueba en Markdown generados por el agente Planner.
- `.features-gen/`: Archivos generados automáticamente por `npx bddgen`. **NUNCA editar manualmente.**

## 2. Reglas de Código y Diseño (POM + BDD)
- **Encapsulamiento estricto:** Nunca coloques selectores (`page.locator`, `getByRole`, etc.) ni aserciones directas (`expect`) dentro de `bdd/steps/*.step.ts`. Toda interacción y validación de UI debe delegarse a métodos dentro de `bdd/pages/*page.ts`.
- **Reutilización (DRY):** Antes de crear pasos nuevos (como inicio de sesión o navegación base), revisa `bdd/steps/` y reutiliza los pasos existentes en el `Background` del `.feature`.
- **Localizadores resilientes:** Prioriza `getByRole`, `getByLabel`, `getByText` o atributos estables (`id`, `name`, `data-testid`). Evita XPath absolutos o clases CSS dinámicas.
- **Sin esperas estáticas:** Está estrictamente prohibido usar `page.waitForTimeout()`. Utiliza las aserciones auto-reintentables de Playwright (`await expect(...).toBeVisible()`, `toHaveText()`, `waitForURL()`).
- **Tipado TypeScript:** Evita el uso de `any` siempre que sea posible y define tipos de retorno explícitos (`Promise<void>`, `Promise<string>`, etc.) en los métodos de los Page Objects.

## 3. Gestión de Ambientes y Datos
- **Prohibido hardcodear credenciales o URLs:** Usa siempre `TestContext.getInstance()` (`base/TestContext.ts`) para obtener variables definidas en `environments.conf` o variables de entorno (`NODE_ENV`, `ROLE`).
- **Estado entre pasos:** Usa `testContext.put(key, value)` y `testContext.get(key)` para compartir datos generados dinámicamente durante un escenario.

## 4. Comandos de Ejecución
Siempre debes compilar los archivos `.feature` con `bddgen` antes de ejecutar Playwright:
- **En Git Bash / Linux / macOS:**
  `npx bddgen && NODE_ENV=desa ROLE=admin npx playwright test --grep '@etiqueta'`
- **En Windows PowerShell:**
  `$env:NODE_ENV="desa"; $env:ROLE="admin"; npx bddgen; npx playwright test --grep '@etiqueta'`

## Excepciones 
  no se deben instalar librerías externas (como Faker) todo dato dinámico debe generarse usando base/DataGenerator.ts (o consultando bdd/database/ si es un dato maestro)