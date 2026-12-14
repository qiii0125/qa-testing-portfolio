# QA Testing Portfolio — Fadhli Shidqi Wiratama

Portofolio Quality Assurance ini berisi dokumentasi pengujian nyata (*Test Plan*, *Test Case Matrix*, *Bug Reports*, *Postman Collection*, dan *Playwright E2E Suite*) yang disusun berdasarkan audit kode sumber, *retesting*, dan verifikasi automated tests dari **4 proyek nyata** di GitHub [`github.com/qiii0125`](https://github.com/qiii0125).

## Ringkasan Metrik Pengujian
- **Total Applications Under Test (AUT):** 4 proyek (REST API, AI/Web Security, Fullstack Laravel, Static SPA)
- **Total Test Cases:** **26** skenario (22 Pass / 4 Fail setelah retesting perbaikan)
- **Total Bug Reports:** **9** temuan nyata (**5 Fixed & Verified**, **4 Open** — 1 Critical, 5 High, 2 Medium, 1 Low)
- **API Automation:** Postman Collection v2.1.0 dengan 6 skenario & assertion script (`pm.test`)
- **UI & E2E Automation:** Playwright TypeScript suite untuk live site `Ailox.cloud` (Desktop & Mobile)

## Cakupan Proyek yang Diuji

| Proyek (AUT) | Tech Stack | Fokus Pengujian | Test Cases | Bugs |
| :--- | :--- | :--- | :---: | :---: |
| [Bitcoin-API-NodeJS](https://github.com/qiii0125/Bitcoin-API-NodeJS) | Node.js, Express 5, csv-parser, Postman | API & Negative Testing | 7 (5 Pass / 2 Fail) | 2 |
| [LLM-Security-Flask](https://github.com/qiii0125/LLM-Security-Flask) | Python, Flask, Flask-Limiter, Ollama (qwen3:8b) | Security, WAF & Load Testing | 6 (6 Pass / 0 Fail) | 2 |
| [Project_MK_Framework_HelmCraft](https://github.com/qiii0125/Project_MK_Framework_HelmCraft) | PHP 8.2, Laravel 12, MySQL, Blade | Functional, CRUD & Edge-Case Testing | 7 (7 Pass / 0 Fail) | 3 |
| [Ailox.cloud](https://github.com/qiii0125/Ailox.cloud) | HTML5, Tailwind CSS, jQuery, Peekobot JS | UI, Responsive & E2E Testing | 6 (4 Pass / 2 Fail) | 2 |

## Struktur Artefak
- [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) — Dokumen Master Test Plan, cakupan pengujian, kriteria *Entry/Exit*, dan matriks *Severity & Priority*.
- [`docs/QA_Portfolio_Fadhli_Shidqi_Wiratama.pdf`](docs/QA_Portfolio_Fadhli_Shidqi_Wiratama.pdf) — Dokumen ringkasan portofolio siap lampir untuk rekruter.
- [`test-cases/Test_Cases_Matrix.csv`](test-cases/Test_Cases_Matrix.csv) & [`test-cases/TEST_CASES.md`](test-cases/TEST_CASES.md) — 26 test case terstruktur (siap impor ke Google Sheets / Excel / Notion).
- [`bug-reports/Bug_Reports_Log.csv`](bug-reports/Bug_Reports_Log.csv) & [`bug-reports/BUG_REPORTS.md`](bug-reports/BUG_REPORTS.md) — 9 laporan bug lengkap (*Steps to Reproduce*, *Expected vs Actual*, *Severity/Priority*, *Root Cause*).
- [`postman/Bitcoin_API_NodeJS.postman_collection.json`](postman/Bitcoin_API_NodeJS.postman_collection.json) — Koleksi Postman siap impor untuk menguji `Bitcoin-API-NodeJS`.
- [`automation/`](automation/) — Skrip E2E & responsive testing menggunakan Playwright (`@playwright/test`).

## Cara Menjalankan Pengujian

### 1. API Testing (Postman)
1. Impor file `postman/Bitcoin_API_NodeJS.postman_collection.json` ke Postman.
2. Jalankan server `Bitcoin-API-NodeJS` secara lokal (`node index.js` di port `8080`).
3. Jalankan **Collection Runner** pada koleksi tersebut (menggunakan variabel `baseUrl = http://localhost:8080` dan `apiKey = kripto-uts-123`).

### 2. E2E & Responsive Testing (Playwright)
```bash
cd automation
npm install
npx playwright install chromium
npm test
```

## Kontak
- **Email:** wiratamafadhli@gmail.com
- **LinkedIn:** [linkedin.com/in/fadhlishidqiwiratama](https://www.linkedin.com/in/fadhlishidqiwiratama)
- **GitHub:** [github.com/qiii0125](https://github.com/qiii0125)
