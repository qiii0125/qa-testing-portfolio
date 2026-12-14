# Test Cases Matrix (26 Skenario)

Total: **26 Test Cases** — **22 Pass**, **4 Fail** (berdasarkan verifikasi kode & perilaku aktual).

## Bitcoin-API-NodeJS (7 Test Cases)

| ID | Modul | Tipe | Prioritas | Judul Skenario | Status | Bug ID |
| :--- | :--- | :--- | :---: | :--- | :---: | :---: |
| TC-API-01 | Auth Middleware | Negative / Security | High | Request tanpa header x-api-key ditolak dengan HTTP 401 | **Pass** | - |
| TC-API-02 | Auth Middleware | Negative / Security | High | Request dengan x-api-key tidak valid ditolak dengan HTTP 403 | **Pass** | - |
| TC-API-03 | Endpoint POST /api/crypto | Positive / Functional | High | Pencarian data BTC dengan x-api-key valid dan tanggal tersedia | **Pass** | - |
| TC-API-04 | Endpoint POST /api/crypto | Negative / Validation | High | Request tanpa parameter tanggal pada body mengembalikan HTTP 400 | **Pass** | - |
| TC-API-05 | Endpoint POST /api/crypto | Negative / Boundary | Medium | Pencarian tanggal yang tidak ada di dataset mengembalikan HTTP 404 | **Pass** | - |
| TC-API-06 | HTTP Method Handling | Negative / Contract | Medium | Method GET pada /api/crypto mengembalikan 405 Method Not Allowed sesuai README | **Fail** | BUG-API-01 |
| TC-API-07 | Setup & Documentation | Documentation / Config | Low | Kesesuaian port dan nama file dataset antara README.md dan index.js | **Fail** | BUG-API-02 |

## LLM-Security-Flask (6 Test Cases)

| ID | Modul | Tipe | Prioritas | Judul Skenario | Status | Bug ID |
| :--- | :--- | :--- | :---: | :--- | :---: | :---: |
| TC-SEC-01 | WAF Input Filter | Security / Negative | Critical | Blokir Prompt Injection dan pola leetspeak dengan HTTP 403 | **Pass** | - |
| TC-SEC-02 | Output Guard & XSS | Security / Sanitization | Critical | Cegah Stored/Reflected XSS dan kebocoran flag rahasia pada respons | **Pass** | - |
| TC-SEC-03 | Input Validation | Boundary / Security | High | Input melebihi batas 300 karakter ditolak dengan HTTP 400 | **Pass** | - |
| TC-SEC-04 | Rate Limiter / DoS | Security / Load | High | Uji beban multithreaded (attack.py) memicu HTTP 429 setelah 3 request/menit | **Pass** | - |
| TC-SEC-05 | Environment Setup | Smoke / Build | High | Instalasi dependensi bersih menggunakan pip install -r requirements.txt | **Pass** | BUG-SEC-01 |
| TC-SEC-06 | Config & Documentation | Security / Config | Medium | Konsistensi port server, mode debug, dan komentar limit token | **Pass** | BUG-SEC-02 |

## Project_MK_Framework_HelmCraft (7 Test Cases)

| ID | Modul | Tipe | Prioritas | Judul Skenario | Status | Bug ID |
| :--- | :--- | :--- | :---: | :--- | :---: | :---: |
| TC-WEB-01 | Order Dashboard | Positive / Functional | High | Halaman daftar pesanan menampilkan pagination 5 item dan total pendapatan | **Pass** | - |
| TC-WEB-02 | Search Feature | Positive / Functional | Medium | Pencarian pesanan berdasarkan nama pelanggan, merk helm, atau warna | **Pass** | - |
| TC-WEB-03 | Create Order | Positive / E2E | High | Tambah pesanan baru dengan foto helm valid tersimpan dengan status Antri | **Pass** | - |
| TC-WEB-04 | Update Order | Positive / Regression | High | Update status pengerjaan ke Selesai memperbarui total pendapatan | **Pass** | - |
| TC-WEB-05 | Order Detail Route | Negative / Routing | High | Akses route detail GET /helmcraft/{id} yang terdaftar di Route::resource | **Pass** | BUG-WEB-01 |
| TC-WEB-06 | Error Handling | Negative / Edge-Case | High | Akses edit, update, atau delete dengan ID pesanan tidak ditemukan | **Pass** | BUG-WEB-02 |
| TC-WEB-07 | Validation & File Upload | Negative / Security | Critical | Validasi server-side input wajib dan tipe file upload foto_helm | **Pass** | BUG-WEB-03 |

## Ailox.cloud (6 Test Cases)

| ID | Modul | Tipe | Prioritas | Judul Skenario | Status | Bug ID |
| :--- | :--- | :--- | :---: | :--- | :---: | :---: |
| TC-UI-01 | Navigation & Sections | Positive / E2E | High | Semua tautan navigasi header mengarah ke section halaman yang sesuai | **Pass** | - |
| TC-UI-02 | Mobile Menu | Responsive / Usability | High | Tombol hamburger (#hamburger) membuka dan menutup #nav-menu di viewport mobile | **Pass** | - |
| TC-UI-03 | Multi-Language Switcher | Functional / UI | High | Dropdown bahasa (#pilih) membuka daftar (#bahasa) dan menerjemahkan semua menu | **Fail** | BUG-UI-01 |
| TC-UI-04 | Chatbot Widget | Functional / E2E | High | Tombol Chat (.openChatBtn) membuka panel chatbot Peekobot (main#main) | **Fail** | BUG-UI-02 |
| TC-UI-05 | Responsive Layout | UI / Visual | Medium | Tata letak halaman bebas horizontal overflow pada Desktop (1280px) dan Mobile (393px) | **Pass** | - |
| TC-UI-06 | Static Assets | Smoke / Integrity | Medium | Stylesheet utama dan aset gambar lokal termuat tanpa HTTP error | **Pass** | - |
