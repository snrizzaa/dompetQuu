"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import { CATEGORY_COLOR_PALETTE } from "@/lib/constants";
import { TransactionType } from "@/types/finance";

interface CategoryManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CategoryManager({ open, onOpenChange }: CategoryManagerProps) {
  const { categories, addCategory, deleteCategory } = useFinance();
  const [nama, setNama] = useState("");
  const [jenis, setJenis] = useState<TransactionType>("pengeluaran");
  const [warna, setWarna] = useState<string>(CATEGORY_COLOR_PALETTE[0]);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nama.trim();
    if (!trimmed) {
      setErrorMsg("Nama kategori wajib diisi.");
      return;
    }

    const exists = categories.some(
      (cat) =>
        cat.jenis === jenis &&
        cat.nama.toLowerCase() === trimmed.toLowerCase()
    );
    if (exists) {
      setErrorMsg(`Kategori "${trimmed}" sudah ada untuk jenis ${jenis}.`);
      return;
    }

    addCategory({ nama: trimmed, jenis, warna });
    setNama("");
    setErrorMsg("");
  };

  const handleDelete = (id: string) => {
    const result = deleteCategory(id);
    if (!result.ok && result.message) {
      setErrorMsg(result.message);
    } else {
      setErrorMsg("");
    }
  };

  const expenseCategories = categories.filter((c) => c.jenis === "pengeluaran");
  const incomeCategories = categories.filter((c) => c.jenis === "pemasukan");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Kelola Kategori</DialogTitle>
          <DialogDescription>
            Tambahkan kategori khusus sesuai kebutuhan pencatatan Anda.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleAddCategory} className="space-y-4 rounded-lg border p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="category-name">Nama Kategori</Label>
              <Input
                id="category-name"
                placeholder="Contoh: Kopi, Freelance, Kos"
                value={nama}
                onChange={(e) => {
                  setNama(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category-type">Jenis Transaksi</Label>
              <Select
                value={jenis}
                onValueChange={(val) => setJenis(val as TransactionType)}
              >
                <SelectTrigger id="category-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pengeluaran">Pengeluaran</SelectItem>
                  <SelectItem value="pemasukan">Pemasukan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Pilih Warna Label</Label>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_COLOR_PALETTE.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setWarna(hex)}
                  aria-label={`Pilih warna ${hex}`}
                  className={`h-7 w-7 rounded-full transition-transform ${
                    warna === hex
                      ? "scale-110 ring-2 ring-primary ring-offset-2 ring-offset-background"
                      : "opacity-80 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-destructive">{errorMsg}</p>
          )}

          <Button type="submit" size="sm" className="w-full sm:w-auto gap-1.5">
            <Plus className="h-4 w-4" />
            <span>Tambah Kategori</span>
          </Button>
        </form>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-rose-600 dark:text-rose-400">
              Kategori Pengeluaran ({expenseCategories.length})
            </h4>
            <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
              {expenseCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: cat.warna }}
                    />
                    <span>{cat.nama}</span>
                  </div>
                  {cat.isDefault ? (
                    <Badge variant="secondary" className="text-[10px]">
                      Bawaan
                    </Badge>
                  ) : (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(cat.id)}
                      title="Hapus kategori kustom"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              Kategori Pemasukan ({incomeCategories.length})
            </h4>
            <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
              {incomeCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: cat.warna }}
                    />
                    <span>{cat.nama}</span>
                  </div>
                  {cat.isDefault ? (
                    <Badge variant="secondary" className="text-[10px]">
                      Bawaan
                    </Badge>
                  ) : (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(cat.id)}
                      title="Hapus kategori kustom"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}