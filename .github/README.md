# Otomasi Pengujian E2E Swag Labs (Playwright & GitHub Actions)

![Playwright Tests](https://github.com/<akbarpermata123>/pw-saucedemo-<6304240049>/actions/workflows/playwright.yml/badge.svg)

Proyek praktikum mata kuliah **Pengujian dan Pemeliharaan Perangkat Lunak** menggunakan Playwright dengan pola Page Object Model (POM), Custom Fixture, Data-Driven Testing, dan integrasi CI/CD multi-browser.

## Struktur Folder
- `.github/workflows/playwright.yml` : Konfigurasi CI/CD matrix (Chromium, Firefox, WebKit)
- `pages/` : Kelas Page Object Model (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`)
- `tests/` : Skenario pengujian E2E dan custom fixture
- `playwright.config.js` : Konfigurasi global Playwright

## Cara Menjalankan Test di Lokal
1. Install dependensi: `npm install`
2. Jalankan semua test: `npx playwright test`
3. Buka HTML report: `npx playwright show-report`