# Roadmap Proyek: Sistem Booking Lapangan Olahraga

Proyek ini bertujuan untuk membangun sistem reservasi lapangan olahraga (Futsal, Badminton, Basket) yang mencegah terjadinya jadwal bentrok (*double-booking*) dan menyediakan antarmuka yang mudah digunakan baik bagi pelanggan maupun pemilik lapangan (Admin).

---

## 📅 Fase 1: Perencanaan & Fondasi UI (Minggu 1)
**Tujuan:** Membuat desain antarmuka dasar dan menyiapkan kerangka proyek.

- [ ] **Menentukan Tech Stack:** (Misalnya: HTML/CSS/JS murni, React.js, atau framework lain untuk Frontend; Firebase atau Node.js/PHP untuk Backend).
- [ ] **Setup Repository:** Membuat folder proyek dan inisialisasi Git.
- [ ] **Pembuatan Wireframe/Mockup:** Merancang tata letak halaman utama dan halaman admin.
- [ ] **Slicing UI Frontend:** 
  - Membuat *Navbar*.
  - Membuat komponen pilihan lapangan (Futsal, Badminton, Basket).
  - Membuat komponen Kalender interaktif.
  - Membuat form *Booking* (Input Nama, No. WhatsApp).

## 🗄️ Fase 2: Struktur Database & Data Dummy (Minggu 2)
**Tujuan:** Merancang basis data dan menyiapkan data awal.

- [ ] **Setup Database:** Mengkonfigurasi Firebase Firestore atau database SQL (MySQL).
- [ ] **Desain Skema Database:**
  - `fields` (Lapangan): `id`, `name`, `type`, `price_per_hour`.
  - `schedules` (Jadwal Operasional): `open_time`, `close_time`.
  - `bookings` (Transaksi): `id`, `field_id`, `user_name`, `user_whatsapp`, `booking_date`, `start_time`, `end_time`, `status`.
- [ ] **Input Data Dummy:** Memasukkan beberapa data lapangan dan data booking statis secara manual untuk keperluan pengujian UI.

## ⚙️ Fase 3: Logika Inti & Validasi - "Cek Bentrok" (Minggu 3)
**Tujuan:** Menerapkan logika pemrograman untuk mencegah jadwal ganda.

- [ ] **Fetch Data Booking:** Menampilkan slot waktu (jam) yang tersedia berdasarkan lapangan dan tanggal yang dipilih pengguna dengan mengambil data dari database.
- [ ] **Logika Cek Bentrok:** 
  - Membandingkan slot jam operasional dengan jam yang sudah ada di tabel `bookings`.
- [ ] **Update UI Slot Waktu:** Menonaktifkan ( *disable* ) tombol slot waktu di layar (Frontend) jika jam tersebut sudah di-booking.
- [ ] **Kalkulasi Harga:** Menghitung total harga otomatis berdasarkan durasi bermain.

## 🚀 Fase 4: Pengiriman Form & Halaman Admin (Minggu 4)
**Tujuan:** Menyelesaikan alur pemesanan dan membuat dashboard pengelolaan untuk pemilik.

- [ ] **Submit Form Booking:** Mengirim data dari form pengguna dan menyimpannya ke tabel `bookings` di database.
- [ ] **Notifikasi Pemesanan:** Menampilkan peringatan sukses (*success alert*) setelah pengguna berhasil memesan.
- [ ] **Halaman Login Admin:** Membuat antarmuka login sederhana untuk akses pemilik/admin.
- [ ] **Dashboard Admin:** 
  - Menampilkan tabel/daftar semua pesanan yang masuk.
  - Menambahkan fitur untuk mengubah status pembayaran (misal: "Belum Bayar" -> "Lunas").

---

## 🌟 Fase 5: Fitur Tambahan / Level Up (Opsional - Masa Depan)
Jika MVP (*Minimum Viable Product*) sudah berjalan lancar, fitur berikut dapat ditambahkan:

- [ ] **Integrasi Payment Gateway:** Menambahkan metode pembayaran otomatis (Midtrans/Xendit) dengan QRIS.
- [ ] **Notifikasi WhatsApp API:** Mengirimkan pesan otomatis berupa struk/pengingat ke WhatsApp pengguna.
- [ ] **Sistem Autentikasi Pelanggan:** Fitur Daftar/Login untuk pengguna agar tidak perlu mengisi nama & WA berkali-kali.
- [ ] **Sistem Member (Loyalty):** Penerapan diskon atau poin bagi pelanggan yang sering menyewa.

---

## 🚀 Fase Lanjutan (Menuju Production / Aplikasi Nyata)
Jika MVP (Minimum Viable Product) yang baru saja kita rakit sudah kamu kuasai, ini adalah *roadmap* panjang (*Full-Stack*) untuk merilis aplikasi ini ke panggung nyata:

### Fase 6: Membangun Backend Sejati (Server & Database)
- Meninggalkan `LocalStorage` dan beralih membangun API Server sendiri (Misal menggunakan **Node.js + Express** atau **PHP Laravel**).
- Menyimpan data di Database Server-Side sungguhan secara *Real-Time* (MySQL / PostgreSQL / Firebase Realtime DB).
- Pengamanan API REST menggunakan JSON Web Token (JWT) agar data pesanan tidak bisa dimodifikasi tanpa otorisasi.

### Fase 7: Autentikasi Pelanggan (Customer Dashboard)
- Ciptakan fitur **Daftar & Login** bagi pelanggan biasa (Penyewa Lapangan).
- Halaman "Riwayat Pesanan" pelanggan: Mereka bisa mengecek pesanan apa saja yang perlahan selesai bulan ini.
- Implementasi **SSO (Single Sign-On)** seperti fitur "Masuk dengan Google".

### Fase 8: Integrasi Payment Gateway *Asli*
- Menyambungkan kode API kita dengan Payment Gateway resmi se-Indonesia (Misal: **Midtrans** atau **Xendit**).
- Mengaktifkan fitur **Webhook**: Begitu pengguna berhasil transfer saldo ShopeePay/OVO/BCA di HP mereka, tabel status di Web Admin kita akan **otomatis** langsung berubah menjadi "Lunas" dalam hitungan seperkian detik!

### Fase 9: Hosting, Deployment & Custom Domain
- Meng-online-kan sisi antarmuka (Frontend) ke platform **Vercel** atau **Netlify** secara gratis.
- Mengunggah mesin Backend (Node / PHP) ke **VPS**, **Render**, atau Servis Cloud.
- Menyewa Domain dan menyambungkannya agar bisa diakses siapa saja dari internet (*Mislanya: www.sportv-arena.com*).
