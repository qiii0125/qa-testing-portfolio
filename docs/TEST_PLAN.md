# Master QA Test Plan — Multi-Project Quality Audit

**Penyusun:** Fadhli Shidqi Wiratama  
**Target Role:** Junior Quality Assurance Engineer Intern  
**Total AUT:** 4 Proyek (`Bitcoin-API-NodeJS`, `LLM-Security-Flask`, `Project_MK_Framework_HelmCraft`, `Ailox.cloud`)

---

## 1. Tujuan & Ruang Lingkup
Dokumen ini merancang pendekatan pengujian sistematis untuk memverifikasi fungsionalitas, keamanan input/output, penanganan galat (*error handling*), konsistensi dokumentasi, dan pengalaman pengguna (*usability & responsiveness*) pada empat proyek perangkat lunak berbasis web dan API.

### Dalam Ruang Lingkup (*In-Scope*)
1. **API & Contract Testing:** Autentikasi header (`x-api-key`), validasi payload JSON, dan kesesuaian kode status HTTP (`200`, `400`, `401`, `403`, `404`, `405`).
2. **Security & Boundary Testing:** Pengujian WAF Prompt Injection/Jailbreak, leetspeak bypass, XSS escaping, batas panjang input (`300` karakter), rate limiting (`429`), dan redaksi secret.
3. **Functional & Database Flow Testing:** Operasi CRUD Laravel (`index`, `create/store`, `edit/update`, `destroy`), pencarian, kalkulasi pendapatan, dan validasi upload berkas.
4. **UI, Responsive & E2E Testing:** Navigasi antar-section, menu mobile (*hamburger*), fitur multi-bahasa, widget chatbot, serta keterbacaan pada viewport Desktop (`1280x720`) dan Mobile (`393x851`).

### Di Luar Ruang Lingkup (*Out-of-Scope*)
- Pengujian penetrasi infrastruktur server produksi atau *stress test* skala ribuan RPS di luar jaringan lokal.
- Pengujian kompatibilitas browser lawas (Internet Explorer).

---

## 2. Metodologi & Jenis Pengujian
- **Static Code & Requirement Review:** Membandingkan spesifikasi `README.md` dan kontrak API terhadap implementasi aktual untuk mendeteksi ketidaksesuaian lebih awal (*shift-left testing*).
- **Black-Box Functional & Negative Testing:** Menguji skenario positif, input kosong/malformed, ID tidak ditemukan, serta metode HTTP yang tidak didukung.
- **API Automation:** Postman Collection v2.1.0 dengan skrip `pm.test()` untuk verifikasi kode status dan struktur JSON.
- **E2E & Responsive Automation:** Playwright (`@playwright/test`) pada Chromium Desktop & Mobile emulation.

---

## 3. Matriks Klasifikasi Severity & Priority

| Level | Definisi Severity (Dampak Teknis) | Definisi Priority (Urgensi Perbaikan) |
| :--- | :--- | :--- |
| **Critical** | Celah keamanan serius, kebocoran data sensitif, atau ketiadaan validasi server-side yang membahayakan integritas sistem. | Harus segera diperbaiki sebelum rilis/deploy berikutnya. |
| **High** | Fitur utama gagal berfungsi (crash/exception, tombol tidak merespons, build/install gagal tanpa workaround). | Diperbaiki pada sprint berjalan sebagai prioritas utama. |
| **Medium** | Perilaku menyimpang dari spesifikasi/dokumentasi atau inkonsistensi konfigurasi dengan dampak terbatas. | Dijadwalkan pada siklus perbaikan berikutnya. |
| **Low** | Kesalahan minor pada teks dokumentasi atau kosmetik UI yang tidak menghambat alur pengguna. | Diperbaiki bila kapasitas tim memungkinkan. |

---

## 4. Kriteria Entry & Exit
- **Entry Criteria:** Kode sumber dan struktur database/aset tersedia di repository; target URL atau konfigurasi lokal teridentifikasi.
- **Exit Criteria:** Seluruh **26 test case** terdokumentasi dengan status yang jelas; semua kegagalan tercatat lengkap sebagai Bug Report beserta *Root Cause* dan rekomendasi perbaikannya (**9 bug** tercatat).

---

## 5. Lingkungan Pengujian & Risiko
- **Environment:** Windows 11, Node.js + Express 5 (port `8080`), Python 3.11 + Flask + Ollama `qwen3:8b` (port `5005`), PHP 8.2 + Laravel 12 + MySQL (`db_rhelm`), Chromium via Playwright (`https://qiii0125.github.io/Ailox.cloud/`).
- **Risiko Utama:** Perbedaan konfigurasi antara `README.md` dan kode aktual (port/nama file), file `requirements.txt` yang rusak akibat merge conflict, serta absennya validasi server-side pada form CRUD.
