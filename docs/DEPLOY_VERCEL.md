# Deploy ke Vercel (step by step)

Repo GitHub: <https://github.com/Stpvx/portofolio>

Project ini adalah Next.js 16, jadi Vercel bisa mendeteksi semuanya otomatis.
Tidak ada environment variable yang wajib diisi.

## 1. Import repo di Vercel

1. Buka <https://vercel.com/new>.
2. Login dengan **Continue with GitHub** (akun `Stpvx`).
3. Di daftar **Import Git Repository**, cari `Stpvx/portofolio`.
   Kalau repo belum muncul, klik **Adjust GitHub App Permissions** lalu beri akses ke repo tersebut.
4. Klik **Import**.

## 2. Isi konfigurasi project

Biarkan hampir semuanya default:

| Setting | Nilai |
| --- | --- |
| Project Name | `portofolio` (atau bebas) |
| Framework Preset | **Next.js** (otomatis) |
| Root Directory | `./` |
| Build Command | `npm run build` (default) |
| Output Directory | `.next` (default, **jangan** diubah ke `out`) |
| Install Command | `npm install` (default) |
| Environment Variables | kosong / tidak perlu |

> Penting: **jangan** mengisi `STPVX_WP_EXPORT`. Variabel itu hanya dipakai untuk
> membuat paket WordPress secara lokal. Kalau diisi di Vercel, build akan
> menghasilkan situs statis, bukan aplikasi Next.js biasa.

## 3. Deploy

1. Klik **Deploy**.
2. Tunggu build selesai (biasanya 1–3 menit). Build akan menjalankan
   `npm install` lalu `npm run build`.
3. Setelah selesai, klik **Visit** untuk membuka domain gratis
   `https://<nama-project>.vercel.app`.

## 4. (Opsional) Pasang domain sendiri

1. Buka project di Vercel → **Settings** → **Domains**.
2. Masukkan domain, misalnya `stephenjonathan.com`, lalu klik **Add**.
3. Ikuti instruksi DNS yang muncul:
   - Domain utama: **A record** ke `76.76.21.21`, atau
   - Subdomain (`www` / `portfolio`): **CNAME** ke `cname.vercel-dns.com`.
4. Tunggu propagasi DNS (beberapa menit sampai 24 jam). Vercel otomatis
   menyiapkan HTTPS.

## 5. Update otomatis

Setiap kali kamu push ke branch `main`, Vercel otomatis build dan deploy ulang:

```bash
git add -A
git commit -m "Update portfolio"
git push
```

Branch lain dan pull request otomatis mendapat **Preview Deployment** dengan URL
sendiri, jadi kamu bisa cek dulu sebelum merge ke `main`.

## 6. Deploy ulang manual

Buka project → tab **Deployments** → pilih deployment → menu **⋯** →
**Redeploy**. Berguna kalau kamu mengganti environment variable atau ingin
build ulang tanpa mengubah kode.

## 7. Pasang portfolio di WordPress.com

Cara paling aman dan gratis: tampilkan portfolio di Vercel, lalu beri link dari
WordPress. Jangan pakai iframe di paket Free — WordPress.com Free menghapus tag
`<iframe>` dan `<script>` saat halaman disimpan.

### A. Tambah link di menu WordPress

1. Buka dashboard WordPress.com → **Appearance** → **Editor** (Site Editor).
2. Pilih **Navigation** (atau buka template Header).
3. Klik **+** → **Custom Link**.
4. Isi:
   - **Label:** `Portfolio`
   - **URL:** `https://<nama-project>.vercel.app`
5. Simpan, lalu buka situs untuk mengecek menunya.

Kalau memakai WP Admin klasik: **Appearance** → **Menus** → **Add Custom
Link** → masukkan URL → **Add to Menu** → **Save Menu**.

### B. Tambah tombol di halaman

1. **Pages** → **Add Page**.
2. Tambahkan block **Button**.
3. Tempel URL Vercel dan ubah teksnya menjadi `View Portfolio`.
4. **Publish**.

### C. Domain sendiri

- Domain yang diarahkan ke Vercel memakai **A record** `76.76.21.21` atau
  **CNAME** `cname.vercel-dns.com` (lihat langkah 4).
- WordPress.com tetap bisa diakses lewat subdomain `namasitus.wordpress.com`
  atau subdomain lain seperti `blog.domain.com`.
- Custom domain di WordPress.com memerlukan paket berbayar, jadi tidak perlu
  membayar dua kali kalau domain utama sudah diarahkan ke Vercel.

## Alternatif: lewat Vercel CLI

```bash
npm i -g vercel
vercel login
vercel          # preview deployment
vercel --prod   # production deployment
```

## Troubleshooting

- **Build gagal karena versi Node** — buka **Settings** → **General** →
  **Node.js Version**, pilih **22.x**, lalu redeploy. Next.js 16 membutuhkan
  Node.js 20.9+.
- **Halaman 404 setelah deploy** — pastikan **Output Directory** tetap default
  `.next`. Jangan diarahkan ke `out`; folder `out/` hanya untuk export WordPress.
- **Font gagal di-build** — `next/font` mengambil font Google saat build. Vercel
  punya akses internet, jadi ini normalnya tidak masalah. Coba **Redeploy** jika
  terjadi gangguan jaringan sementara.
- **Video/foto tidak muncul** — pastikan folder `public/` ikut ter-commit
  (sudah ikut di repo ini) dan tidak diblokir `.gitignore`.
