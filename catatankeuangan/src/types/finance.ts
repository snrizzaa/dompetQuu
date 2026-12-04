export type TransactionType = "pemasukan" | "pengeluaran";

export interface Category {
  id: string;
  nama: string;
  jenis: TransactionType;
  warna: string;
  isDefault?: boolean;
}

export interface Transaction {
  id: string;
  jenis: TransactionType;
  nominal: number;
  kategoriId: string;
  tanggal: string; // Format: YYYY-MM-DD
  deskripsi: string;
  createdAt: string;
}