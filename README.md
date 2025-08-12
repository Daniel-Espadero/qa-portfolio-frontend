# QA Portfolio Starter (Frontend Only) — Playwright + Cypress (JS)

Frontend-first setup om UI-tests te draaien zonder backend-koppelingen.
Base URL staat op **https://testing.qaautomationlabs.com**. Later kun je dit eenvoudig aanpassen.

## Inhoud
- **Playwright (JS)** met 1 smoke test
- **Cypress (JS)** met 1 smoke test
- **Docs**-map met lege templates (testcases/bugreports/testplan)
- **GitHub Actions** workflow (CI) die beide frameworks draait en rapporten uploadt
- `.gitignore`

## Snel starten (lokaal)
1. Installeer Node 18+ en open deze map in VS Code
2. Playwright:
   ```bash
   cd playwright-js
   npm install
   npx playwright install --with-deps
   npx playwright test
   npx playwright show-report
   ```
3. Cypress:
   ```bash
   cd ../cypress-js
   npm install
   npx cypress open   # of headless: npx cypress run
   ```

## GitHub
```bash
git init
git add .
git commit -m "init: frontend-only pw + cy"
# Maak een lege repo op GitHub, voeg dan toe:
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## Base URL aanpassen
Wijzig `baseURL` in:
- `playwright-js/playwright.config.js`
- `cypress-js/cypress.config.js`

Veel succes met je frontend tests!
