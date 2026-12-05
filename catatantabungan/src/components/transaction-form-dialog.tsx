"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFinance } from "@/context/finance-context";
import { formatRibuan, getTodayDateString } from "@/lib/utils";
import { Transaction, TransactionType } from "@/types/finance";

interface TransactionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingTransaction?: Transaction | null;
  onOpenCategoryManager: () => void;
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  editingTransaction = null,
  onOpenCategoryManager,
}: TransactionFormDialogProps) {
  const { categories, addTransaction, updateTransaction } = useFinance();

  const [jenis, setJenis] = useState<TransactionType>("pengeluaran");
  const [nominalDisplay, setNominalDisplay] = useState<string>("");
  const [kategoriId, setKategoriId] = useState<string>("");
  const [tanggal, setTanggal] = useState<string>(getTodayDateString());
  const [deskripsi, setDeskripsi] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const filteredCategories = useMemo(
    () => categories.filter((cat) => cat.jenis === jenis),
    [categories, jenis]
  );

  useEffect(() => {
    if (!open) return;

    if (editingTransaction) {
      setJenis(editingTransaction.jenis);
      setNominalDisplay(formatRibuan(editingTransaction.nominal));
      setKategoriId(editingTransaction.kategoriId);
      setTanggal(editingTransaction.tanggal);
      setDeskripsi(editingTransaction.deskripsi);
      setErrorMsg("");
    } else {
      const defaultType: TransactionType = "pengeluaran";
      const firstCat = categories.find((c) => c.jenis === defaultType);
      setJenis(defaultType);
      setNominalDisplay("");
      setKategoriId(firstCat ? firstCat.id : "");
      setTanggal(getTodayDateString());
      setDeskripsi("");
      setErrorMsg("");
    }
  }, [open, editingTransaction, categories]);

  const handleTypeChange = (nextType: TransactionType) => {
    setJenis(nextType);
    const matchingCats = categories.filter((cat) => cat.jenis === nextType);
    if (!matchingCats.some((cat) => cat.id === kategoriId)) {
      setKategoriId(matchingCats[0]?.id ?? "");
    }
  };

  const handleNominalChange = (rawValue: string) => {
    const digitsOnly = rawValue.replace(/\D/g, "");
    if (!digitsOnly) {
      setNominalDisplay("");
      return;
    }
    const parsedNumber = Number(digitsOnly);
    setNominalDisplay(formatRibuan(parsedNumber));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numericNominal: number = Number(nominalDisplay.replace(/\D/g, ""));
    if (!Number.isFinite(numericNominal) || numericNominal <= 0) {
      setErrorMsg("Nominal harus lebih besar dari Rp 0.");
      return;
    }

    if (!kategoriId) {
      setErrorMsg("Silakan pilih kategori terlebih dahulu.");
      return;
    }

    if (!tanggal) {
      setErrorMsg("Tanggal wajib diisi.");
      return;
    }

    const payload = {
      jenis,
      nominal: numericNominal,
      kategoriId,
      tanggal,
      deskripsi: deskripsi.trim() || "Tanpa keterangan",
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload);
    } else {
      addTransaction(payload);
    }

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editingTransaction ? "Edit Transaksi" : "Tambah Transaksi Baru"}
          </DialogTitle>
          <DialogDescription>
            {editingTransaction
              ? "Perbarui rincian transaksi di bawah ini."
              : "Catat pemasukan atau pengeluaran harian Anda."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Jenis Transaksi</Label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleTypeChange("pengeluaran")}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  jenis === "pengeluaran"
                    ? "border-rose-600 bg-rose-600 text-white"
                    : "border-input bg-background text-foreground hover:bg-accent"
                }`}
              >
                Pengeluaran
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange("pemasukan")}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                  jenis === "pemasukan"
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-input bg-background text-foreground hover:bg-accent"
                }`}
              >
                Pemasukan
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tx-nominal">Nominal (IDR)</Label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                Rp
              </span>
              <Input
                id="tx-nominal"
                type="text"
                inputMode="numeric"
                placeholder="0"
                className="pl-9 font-semibold"
                value={nominalDisplay}
                onChange={(e) => handleNominalChange(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="tx-category">Kategori</Label>
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onOpenCategoryManager();
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <Plus className="h-3 w-3" />
                <span>Kategori Baru</span>
              </button>
            </div>
            <Select value={kategoriId} onValueChange={setKategoriId}>
              <SelectTrigger id="tx-category">
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {filteredCategories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: cat.warna }}
                      />
                      <span>{cat.nama}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tx-date">Tanggal</Label>
            <Input
              id="tx-date"
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tx-desc">Deskripsi</Label>
            <Input
              id="tx-desc"
              type="text"
              placeholder="Contoh: Makan siang, Bensin motor, Gaji bulanan"
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-destructive">{errorMsg}</p>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Batal
            </Button>
            <Button type="submit">
              {editingTransaction ? "Simpan Perubahan" : "Simpan Transaksi"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}