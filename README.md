# Playwright AI Testing

Test automation framework built with **Playwright (JavaScript)**, using the Page Object Model. AI-assisted testing features are planned.

**Demo site under test:** [SauceDemo](https://www.saucedemo.com), a public practice shop. No client or employer code is used.

## What is covered so far

- Login: valid login, wrong username, wrong password
- Page Object Model (`page/LoginPage.js`, `page/InventoryPage.js`)
- Reports: HTML and JSON (`results/results.json`)

## Coming next

- Sorting, cart and checkout tests
- Log in once and reuse the session
- API tests
- GitHub Actions pipeline

## Tech stack

Playwright, JavaScript, Node.js, GitHub Actions

## How to run

```bash
npm install
npx playwright install chromium
npx playwright test
npx playwright show-report
```

## Project structure

```
page/       Page Objects (locators and actions)
tests/      Test files
results/    JSON test results (generated)
```
