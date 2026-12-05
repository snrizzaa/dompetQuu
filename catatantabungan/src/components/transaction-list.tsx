"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Filter, Pencil, ReceiptText, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFinance } from "@/context/finance-context";
import {
  formatBulanIndonesia,
  formatRupiah,
  formatTanggalIndonesia,
  getCurrentMonthString,
} from "@/lib/utils";
import { Transaction, TransactionType } from "@/types/finance";

interface TransactionListProps {
  onEditTransaction: (transaction: Transaction) => void;
}

export function TransactionList({ onEditTransaction }: TransactionListProps) {
  const { transactions, getCategoryById, deleteTransaction, isHydrated } =
    useFinance();

  const currentMonth = getCurrentMonthString();
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonth);
  const [selectedType, setSelectedType] = useState<"semua" | TransactionType>(
    "semua"
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const availableMonths = useMemo(() => {
    const monthSet = new Set<string>([currentMonth]);
    for (const tx of transactions) {
      if (tx.tanggal && tx.tanggal.length >= 7) {
        monthSet.add(tx.tanggal.slice(0, 7));
      }
    }
    return Array.from(monthSet).sort((a, b) => b.localeCompare(a));
  }, [transactions, currentMonth]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        const matchesMonth =
          selectedMonth === "semua" || tx.tanggal.startsWith(selectedMonth);
        const matchesType =
          selectedType === "semua" || tx.jenis === selectedType;
        return matchesMonth && matchesType;
      })
      .sort((a, b) => {
        const dateCompare = b.tanggal.localeCompare(a.tanggal);
        if (dateCompare !== 0) return dateCompare;
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [transactions, selectedMonth, selectedType]);

  return (
    <Card className="flex flex-col">
      <CardHeader className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <ReceiptText className="h-4 w-4 text-primary" />
              <span>Riwayat Transaksi</span>
            </CardTitle>
            <CardDescription>
              {isHydrated
                ? `Menampilkan ${filteredTransactions.length} transaksi`
                : "Memuat data transaksi..."}
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="w-[175px]">
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger aria-label="Filter berdasarkan bulan">
                  <Calendar className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                  <SelectValue placeholder="Pilih Bulan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="semua">Semua Bulan</SelectItem>
                  {availableMonths.map((month) => (
                    <SelectItem key={month} value={month}>
                      {formatBulanIndonesia(month)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-[155px]">
              <Select
                value={selectedType}
                onValueChange={(val) =>
                  setSelectedType(val as "semua" | TransactionType)
                }
              >
                <SelectTrigger aria-label="Filter berdasarkan jenis">
                  <Filter className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                  <SelectValue placeholder="Jenis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="semua">Semua Jenis</SelectItem>
                  <SelectItem value="pemasukan">Pemasukan</SelectItem>
                  <SelectItem value="pengeluaran">Pengeluaran</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {!isHydrated || filteredTransactions.length === 0 ? (
          <div className="flex h-[280px] flex-col items-center justify-center rounded-lg border border-dashed p-6 text-center">
            <ReceiptText className="mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm font-medium text-muted-foreground">
              Tidak ada transaksi ditemukan
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Coba ubah filter bulan/jenis atau tambahkan transaksi baru.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredTransactions.map((tx) => {
              const category = getCategoryById(tx.kategoriId);
              const isIncome = tx.jenis === "pemasukan";
              const isConfirming = confirmDeleteId === tx.id;

              return (
                <div
                  key={tx.id}
                  className="flex flex-col justify-between gap-3 rounded-lg border p-3.5 transition-colors hover:bg-accent/40 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span
                      className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: category ? category.warna : "#94a3b8",
                      }}
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-semibold">
                          {tx.deskripsi}
                        </p>
                        <Badge variant="secondary" className="text-[11px]">
                          {category ? category.nama : "Tanpa Kategori"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatTanggalIndonesia(tx.tanggal)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span
                      className={`text-sm font-bold whitespace-nowrap ${
                        isIncome
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {isIncome ? "+ " : "- "}
                      {formatRupiah(tx.nominal)}
                    </span>

                    {isConfirming ? (
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="h-8 px-2.5 text-xs"
                          onClick={() => {
                            deleteTransaction(tx.id);
                            setConfirmDeleteId(null);
                          }}
                        >
                          Hapus
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Batal
                        </Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => onEditTransaction(tx)}
                          title="Edit transaksi"
                          aria-label="Edit transaksi"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => setConfirmDeleteId(tx.id)}
                          title="Hapus transaksi"
                          aria-label="Hapus transaksi"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}