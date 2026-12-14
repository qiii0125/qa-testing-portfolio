# Bug Reports Log (9 Temuan Terverifikasi)

Seluruh bug di bawah ini merupakan temuan nyata dari inspeksi kode sumber dan alur eksekusi pada keempat repository.

## BUG-API-01 — Request GET /api/crypto mengembalikan HTTP 404 alih-alih 405 Method Not Allowed
- **Project:** `Bitcoin-API-NodeJS` | **Severity:** `Medium` | **Priority:** `Medium` | **Status:** `Open`
- **Environment:** Node.js + Express 5 (index.js)
- **Steps to Reproduce:**
  1. Jalankan server index.js di port 8080.<br>2. Kirim request GET http://localhost:8080/api/crypto dengan header x-api-key: kripto-uts-123.
- **Expected Result:** Server mengembalikan HTTP 405 Method Not Allowed sesuai dokumentasi error handling di README.md.
- **Actual Result:** Express mengembalikan response default 404 Cannot GET /api/crypto karena route GET dan handler 405/500 belum diimplementasikan.
- **Root Cause & Rekomendasi:** Hanya app.post('/api/crypto') yang terdaftar di index.js. Tambahkan app.all('/api/crypto', ...) untuk mengembalikan HTTP 405 serta error middleware 500.

## BUG-API-02 — Ketidaksesuaian port dan nama file dataset antara README.md dan index.js
- **Project:** `Bitcoin-API-NodeJS` | **Severity:** `Low` | **Priority:** `Low` | **Status:** `Open`
- **Environment:** README.md vs index.js
- **Steps to Reproduce:**
  1. Buka README.md dan baca instruksi menjalankan server dan file CSV.<br>2. Bandingkan dengan isi index.js dan daftar file repo.
- **Expected Result:** Dokumentasi README menyebutkan port 8080 dan file btc.csv sesuai implementasi aktual.
- **Actual Result:** README menyebut port 3000 dan dataset_bitcoin.csv, padahal index.js berjalan di port 8080 dan membaca btc.csv.
- **Root Cause & Rekomendasi:** Dokumentasi belum diperbarui setelah refactor port/dataset. Sinkronkan README.md dengan index.js.

## BUG-SEC-01 — Marker Git merge conflict tertinggal di requirements.txt sehingga instalasi gagal
- **Project:** `LLM-Security-Flask` | **Severity:** `High` | **Priority:** `High` | **Status:** `Open`
- **Environment:** Python 3.x / pip install -r requirements.txt
- **Steps to Reproduce:**
  1. Clone repository https://github.com/qiii0125/LLM-Security-Flask.<br>2. Jalankan perintah 'pip install -r requirements.txt'.
- **Expected Result:** Seluruh dependensi (Flask, requests, markupsafe, flask-limiter) terpasang tanpa error.
- **Actual Result:** File requirements.txt masih berisi marker conflict Git (<<<<<<<, =======, >>>>>>>) sehingga pip gagal melakukan instalasi.
- **Root Cause & Rekomendasi:** Merge conflict tidak diselesaikan sebelum commit. Bersihkan marker dan sisakan daftar paket valid beserta versinya.

## BUG-SEC-02 — Ketidaksesuaian port README (5000 vs 5005), debug=True aktif, dan komentar num_predict
- **Project:** `LLM-Security-Flask` | **Severity:** `Medium` | **Priority:** `Medium` | **Status:** `Open`
- **Environment:** app.py & README.md
- **Steps to Reproduce:**
  1. Buka README.md bagian cara menjalankan aplikasi (tertera 127.0.0.1:5000).<br>2. Periksa app.py pada app.run() dan payload options Ollama.
- **Expected Result:** README mengarah ke port 5005, debug=False pada konfigurasi aman, dan komentar token sesuai nilai config.
- **Actual Result:** app.py berjalan di port 5005 dengan debug=True (berisiko mengekspos Werkzeug debugger), sementara komentar menyebut 150 token padahal num_predict=1000.
- **Root Cause & Rekomendasi:** Perbarui README.md ke port 5005, matikan debug=True lewat env var, dan samakan komentar dengan nilai num_predict.

## BUG-WEB-01 — Route GET /helmcraft/{id} memicu BadMethodCallException karena show() belum ada
- **Project:** `Project_MK_Framework_HelmCraft` | **Severity:** `High` | **Priority:** `High` | **Status:** `Open`
- **Environment:** Laravel 12 (routes/web.php & PesananController.php)
- **Steps to Reproduce:**
  1. Jalankan aplikasi Laravel HelmCraft.<br>2. Akses URL GET /helmcraft/1.
- **Expected Result:** Menampilkan halaman detail pesanan atau mengembalikan HTTP 404/405 dengan rapi.
- **Actual Result:** Laravel melempar BadMethodCallException: Method App\Http\Controllers\PesananController::show does not exist.
- **Root Cause & Rekomendasi:** routes/web.php memakai Route::resource() penuh sementara show() tidak ditulis. Implementasikan show() atau batasi dengan ->except(['show']).

## BUG-WEB-02 — Null-dereference crash saat mengakses edit/update/destroy dengan ID tidak ditemukan
- **Project:** `Project_MK_Framework_HelmCraft` | **Severity:** `High` | **Priority:** `High` | **Status:** `Open`
- **Environment:** PesananController.php (edit, update, destroy)
- **Steps to Reproduce:**
  1. Buka GET /helmcraft/999999/edit atau kirim DELETE /helmcraft/999999 untuk ID yang tidak ada di DB.
- **Expected Result:** Aplikasi mengembalikan HTTP 404 Not Found atau redirect dengan pesan 'Data tidak ditemukan'.
- **Actual Result:** Aplikasi crash (Attempt to read property on null) karena hasil query first()/find() langsung diakses tanpa null check.
- **Root Cause & Rekomendasi:** Gunakan findOrFail($id) atau tambahkan pengecekan if (!$d) return abort(404) sebelum mengakses properti model.

## BUG-WEB-03 — Tidak ada validasi server-side & MIME/size upload foto_helm serta tanpa DB transaction
- **Project:** `Project_MK_Framework_HelmCraft` | **Severity:** `Critical` | **Priority:** `High` | **Status:** `Open`
- **Environment:** PesananController.php (store & update)
- **Steps to Reproduce:**
  1. Kirim POST /helmcraft dengan field wajib kosong atau nilai biaya negatif/teks.<br>2. Upload file non-gambar (misal .php/.txt) pada input foto_helm.
- **Expected Result:** Server menolak input dengan HTTP 422 dan hanya mengizinkan gambar (jpg/png/webp) dengan batas ukuran aman.
- **Actual Result:** store() dan update() langsung menyimpan input dan memindahkan file upload ke public/uploads tanpa $request->validate() maupun DB::transaction().
- **Root Cause & Rekomendasi:** Tambahkan $request->validate() (termasuk rules image|mimes:jpg,jpeg,png|max:2048), simpan file ke storage non-eksekusi, dan bungkus mutasi dengan DB::transaction().

## BUG-UI-01 — Handler dropdown bahasa (#pilih) ter-comment dan tautan #FAQ kehilangan atribut key
- **Project:** `Ailox.cloud` | **Severity:** `High` | **Priority:** `High` | **Status:** `Open`
- **Environment:** Live Site / dist/js/script.js & index.html
- **Steps to Reproduce:**
  1. Buka https://qiii0125.github.io/Ailox.cloud/.<br>2. Klik tombol pemilih bahasa (#pilih) pada header.<br>3. Periksa atribut elemen <a href='#FAQ'>.
- **Expected Result:** Dropdown #bahasa terbuka untuk memilih bahasa (EN/ID/JP/KR) dan seluruh menu termasuk FAQ ikut diterjemahkan.
- **Actual Result:** Event klik untuk membuka #bahasa di-comment di dist/js/script.js sehingga menu bahasa tersembunyi, dan tautan #FAQ tidak memiliki atribut key.
- **Root Cause & Rekomendasi:** Aktifkan kembali toggle click listener untuk #pilih -> #bahasa dan tambahkan atribut key='FAQ' beserta entri terjemahannya di arrLang.

## BUG-UI-02 — Konflik fungsi global openForm()/closeForm() mematahkan widget chatbot dan markup HTML ganda
- **Project:** `Ailox.cloud` | **Severity:** `High` | **Priority:** `High` | **Status:** `Open`
- **Environment:** index.html & dist/js/script.js
- **Steps to Reproduce:**
  1. Buka https://qiii0125.github.io/Ailox.cloud/.<br>2. Klik tombol 'Chat' (.openChatBtn) di pojok kanan bawah.<br>3. Inspeksi index.html bagian chatbot dan tag <head>.
- **Expected Result:** Fungsi openForm() menampilkan panel chatbot main#main, serta dokumen hanya memiliki satu tag <html> dan stylesheet valid.
- **Actual Result:** dist/js/script.js mendefinisikan ulang openForm()/closeForm() yang menargetkan #myForm (elemen tidak ada), menimpa script inline main#main; selain itu terdapat nested <!DOCTYPE html> dan <link href='https://countryflagsapi.com/:filetype/:code'> rusak.
- **Root Cause & Rekomendasi:** Hapus fungsi openForm()/closeForm() duplikat di dist/js/script.js, keluarkan nested <!DOCTYPE html> dari index.html, dan hapus link placeholder countryflagsapi.
