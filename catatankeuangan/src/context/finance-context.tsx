"use client";

import React, { createContext, useCallback, useContext, useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DEFAULT_CATEGORIES, STORAGE_KEYS } from "@/lib/constants";
import { generateId } from "@/lib/utils";
import { Category, Transaction, TransactionType } from "@/types/finance";

interface TransactionInput {
  jenis: TransactionType;
  nominal: number;
  kategoriId: string;
  tanggal: string;
  deskripsi: string;
}

interface CategoryInput {
  nama: string;
  jenis: TransactionType;
  warna: string;
}

interface FinanceContextValue {
  transactions: Transaction[];
  categories: Category[];
  isHydrated: boolean;
  addTransaction: (input: TransactionInput) => void;
  updateTransaction: (id: string, input: TransactionInput) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (input: CategoryInput) => Category;
  deleteCategory: (id: string) => { ok: boolean; message?: string };
  getCategoryById: (id: string) => Category | undefined;
}

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions, isTxHydrated] = useLocalStorage<Transaction[]>(
    STORAGE_KEYS.TRANSACTIONS,
    []
  );
  const [categories, setCategories, isCatHydrated] = useLocalStorage<Category[]>(
    STORAGE_KEYS.CATEGORIES,
    DEFAULT_CATEGORIES
  );

  const isHydrated = isTxHydrated && isCatHydrated;

  const addTransaction = useCallback(
    (input: TransactionInput) => {
      const numericAmount = Number(input.nominal);
      if (!Number.isFinite(numericAmount) || numericAmount <= 0) return;

      const newTransaction: Transaction = {
        id: generateId(),
        jenis: input.jenis,
        nominal: numericAmount,
        kategoriId: input.kategoriId,
        tanggal: input.tanggal,
        deskripsi: input.deskripsi.trim(),
        createdAt: new Date().toISOString(),
      };

      setTransactions((prev) => [newTransaction, ...prev]);
    },
    [setTransactions]
  );

  const updateTransaction = useCallback(
    (id: string, input: TransactionInput) => {
      const numericAmount = Number(input.nominal);
      if (!Number.isFinite(numericAmount) || numericAmount <= 0) return;

      setTransactions((prev) =>
        prev.map((tx) =>
          tx.id === id
            ? {
                ...tx,
                jenis: input.jenis,
                nominal: numericAmount,
                kategoriId: input.kategoriId,
                tanggal: input.tanggal,
                deskripsi: input.deskripsi.trim(),
              }
            : tx
        )
      );
    },
    [setTransactions]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      setTransactions((prev) => prev.filter((tx) => tx.id !== id));
    },
    [setTransactions]
  );

  const addCategory = useCallback(
    (input: CategoryInput): Category => {
      const newCategory: Category = {
        id: `cat-custom-${generateId()}`,
        nama: input.nama.trim(),
        jenis: input.jenis,
        warna: input.warna,
        isDefault: false,
      };
      setCategories((prev) => [...prev, newCategory]);
      return newCategory;
    },
    [setCategories]
  );

  const deleteCategory = useCallback(
    (id: string): { ok: boolean; message?: string } => {
      const target = categories.find((cat) => cat.id === id);
      if (!target) {
        return { ok: false, message: "Kategori tidak ditemukan." };
      }
      if (target.isDefault) {
        return { ok: false, message: "Kategori bawaan tidak dapat dihapus." };
      }
      const isUsed = transactions.some((tx) => tx.kategoriId === id);
      if (isUsed) {
        return {
          ok: false,
          message: "Kategori masih digunakan oleh transaksi yang ada.",
        };
      }
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
      return { ok: true };
    },
    [categories, transactions, setCategories]
  );

  const getCategoryById = useCallback(
    (id: string) => categories.find((cat) => cat.id === id),
    [categories]
  );

  const value = useMemo(
    () => ({
      transactions,
      categories,
      isHydrated,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      deleteCategory,
      getCategoryById,
    }),
    [
      transactions,
      categories,
      isHydrated,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      deleteCategory,
      getCategoryById,
    ]
  );

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance(): FinanceContextValue {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance harus digunakan di dalam FinanceProvider");
  }
  return context;
}