# Setup Firebase + Cloudinary (dari nol)

Panduan ini untuk menyambungkan halaman admin (`/kelola-bebe-x7f2`) supaya
perubahan teks & foto/video yang kamu simpan di sana benar-benar muncul di
website utama.

**100% gratis, tanpa kartu kredit sama sekali:**
- **Firestore** (dari Firebase) → menyimpan semua teks (judul, cerita, dll).
- **Cloudinary** → menyimpan semua foto & video.

> Kenapa tidak pakai Firebase Storage saja? Karena sejak pertengahan 2024,
> Google mewajibkan Firebase Storage pakai paket berbayar (Blaze) meskipun
> pemakaiannya masih dalam batas gratis — tetap butuh kartu terdaftar.
> Cloudinary tidak mewajibkan itu, jadi kita pakai Cloudinary khusus untuk
> foto/video.

Perkiraan waktu: **10–15 menit**.

---

## BAGIAN 1 — Firestore (untuk teks)

### 1. Buat project Firebase

1. Buka https://console.firebase.google.com
2. Login pakai akun Google kamu.
3. Klik **"Add project"** / **"Tambah project"**.
4. Kasih nama bebas, misal `bebe-birthday`.
5. Google Analytics boleh dimatikan → klik **Create project** → **Continue**.

### 2. Aktifkan Firestore Database

1. Di sidebar kiri, klik **Build → Firestore Database**.
2. Klik **Create database**.
3. Pilih lokasi server (pilih yang paling dekat, misal `asia-southeast1` / `asia-southeast2`).
4. Pilih mode **"Start in production mode"**.
5. Klik **Create/Enable**.

> **Jangan buka Storage sama sekali** — itu yang memicu permintaan upgrade
> Blaze/billing tadi. Kita tidak memakainya.

### 3. Buat Service Account (kunci rahasia untuk server)

1. Klik ikon ⚙️ (gear) di sebelah **"Project Overview"** (pojok kiri atas) → **Project settings**.
2. Buka tab **Service accounts**.
3. Klik **"Generate new private key"**.
4. File `.json` akan ke-download — simpan baik-baik, jangan dibagikan ke siapa pun.

---

## BAGIAN 2 — Cloudinary (untuk foto & video)

### 4. Buat akun Cloudinary

1. Buka https://cloudinary.com/users/register_free
2. Daftar pakai email atau akun Google (tidak perlu kartu kredit sama sekali).
3. Setelah masuk, kamu akan langsung diarahkan ke **Dashboard**.

### 5. Ambil kredensial Cloudinary

Di halaman **Dashboard** Cloudinary, langsung terlihat kotak **"API Environment variable"**
atau bagian **Account Details** berisi:
- **Cloud Name**
- **API Key**
- **API Secret** (klik ikon mata 👁️ untuk menampilkan)

Catat ketiganya.

---

## BAGIAN 3 — Isi file `.env.local`

1. Di folder project (sejajar dengan `package.json`), copy file `.env.local.example` menjadi `.env.local`.
2. Isi bagian Firebase dari file `.json` yang di-download tadi:

   ```
   FIREBASE_PROJECT_ID=bebe-birthday-xxxxx          <- dari "project_id"
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-...       <- dari "client_email"
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"   <- dari "private_key", copy PERSIS
   ```

3. Isi bagian Cloudinary dari Dashboard tadi:

   ```
   CLOUDINARY_CLOUD_NAME=xxxxxxxxx
   CLOUDINARY_API_KEY=xxxxxxxxxxxxxxx
   CLOUDINARY_API_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
   ```

## 6. Install dependency & jalankan

```
npm install
npm run dev
```

## 7. Buka halaman admin

Buka `http://localhost:3000/kelola-bebe-x7f2` di browser.

- Kalau tidak muncul warning kuning apa pun → semua sudah tersambung.
- Coba edit sesuatu / upload foto → klik **Simpan Perubahan** → refresh halaman
  utama (`http://localhost:3000`), perubahan seharusnya sudah muncul.

## Mengganti link rahasia admin

Link admin saat ini: `/kelola-bebe-x7f2`. Kalau mau menggantinya:

1. Rename folder `app/kelola-bebe-x7f2` jadi nama lain, misal `app/rahasia-ulang-tahun-99`.
2. Restart `npm run dev`.
3. Link baru: `/rahasia-ulang-tahun-99`.

## Saat deploy ke Vercel/Netlify/dst

Masukkan ke-6 variabel dari `.env.local` (`FIREBASE_PROJECT_ID`,
`FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`, `CLOUDINARY_CLOUD_NAME`,
`CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`) ke **Environment Variables**
di dashboard hosting-nya juga — file `.env.local` di komputer kamu tidak ikut
ter-upload (memang sengaja, demi keamanan).

Catatan soal video: kalau deploy ke **Vercel paket gratis**, ada batas ukuran
request (~4.5MB) yang bisa bikin upload video langsung gagal walau di bawah
100MB. Kalau itu terjadi, pakai opsi tempel link video (YouTube "Unlisted",
dll) di halaman admin sebagai gantinya.
