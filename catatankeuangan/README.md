# CatatanKeuangan — Website Pencatat Pemasukan & Pengeluaran Harian

Website sederhana berbasis **Next.js 14+ (App Router & TypeScript)** untuk mencatat pemasukan dan pengeluaran harian. Seluruh data disimpan langsung di **localStorage** browser tanpa memerlukan login, database, maupun server backend.

## Fitur Utama

- **CRUD Transaksi**: Tambah, lihat, edit, dan hapus transaksi (pemasukan/pengeluaran, nominal angka dalam Rupiah, kategori, tanggal, dan deskripsi).
- **Manajemen Kategori**: Dilengkapi kategori bawaan (*Makan, Transport, Belanja, Tagihan, Hiburan, Kesehatan, Gaji, Bonus, Investasi, Lainnya*) serta fitur tambah kategori kustom lengkap dengan pilihan warna.
- **Dashboard Ringkasan**: Menampilkan Total Pemasukan bulan ini, Total Pengeluaran bulan ini, Saldo bulan ini, Saldo keseluruhan, dan grafik **Pie Chart** pengeluaran per kategori bulan ini.
- **Filter Transaksi**: Filter riwayat transaksi berdasarkan bulan dan jenis transaksi (`Semua`, `Pemasukan`, `Pengeluaran`).
- **Format Rupiah Otomatis**: Pemformatan mata uang IDR (`Rp`) otomatis pada input maupun tampilan laporan.
- **Responsif & Dark Mode**: Tampilan nyaman di desktop maupun mobile dengan dukungan tema terang dan gelap.

## Cara Menjalankan di Lokal

1. **Install dependencies:**
   ```bash
   npm install