import { Category } from "@/types/finance";

export const STORAGE_KEYS = {
  TRANSACTIONS: "catatan_keuangan_transactions_v1",
  CATEGORIES: "catatan_keuangan_categories_v1",
  THEME: "catatan_keuangan_theme_v1",
} as const;

export const DEFAULT_CATEGORIES: Category[] = [
  // Kategori Pengeluaran
  {
    id: "cat-makan",
    nama: "Makan",
    jenis: "pengeluaran",
    warna: "#ef4444",
    isDefault: true,
  },
  {
    id: "cat-transport",
    nama: "Transport",
    jenis: "pengeluaran",
    warna: "#f97316",
    isDefault: true,
  },
  {
    id: "cat-belanja",
    nama: "Belanja",
    jenis: "pengeluaran",
    warna: "#eab308",
    isDefault: true,
  },
  {
    id: "cat-tagihan",
    nama: "Tagihan",
    jenis: "pengeluaran",
    warna: "#8b5cf6",
    isDefault: true,
  },
  {
    id: "cat-hiburan",
    nama: "Hiburan",
    jenis: "pengeluaran",
    warna: "#ec4899",
    isDefault: true,
  },
  {
    id: "cat-kesehatan",
    nama: "Kesehatan",
    jenis: "pengeluaran",
    warna: "#06b6d4",
    isDefault: true,
  },
  {
    id: "cat-lainnya-keluar",
    nama: "Lainnya",
    jenis: "pengeluaran",
    warna: "#64748b",
    isDefault: true,
  },
  // Kategori Pemasukan
  {
    id: "cat-gaji",
    nama: "Gaji",
    jenis: "pemasukan",
    warna: "#10b981",
    isDefault: true,
  },
  {
    id: "cat-bonus",
    nama: "Bonus",
    jenis: "pemasukan",
    warna: "#14b8a6",
    isDefault: true,
  },
  {
    id: "cat-investasi",
    nama: "Investasi",
    jenis: "pemasukan",
    warna: "#3b82f6",
    isDefault: true,
  },
  {
    id: "cat-lainnya-masuk",
    nama: "Lainnya",
    jenis: "pemasukan",
    warna: "#6366f1",
    isDefault: true,
  },
];

export const CATEGORY_COLOR_PALETTE: string[] = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#f43f5e",
  "#64748b",
];