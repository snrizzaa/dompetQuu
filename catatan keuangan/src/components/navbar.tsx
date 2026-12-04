"use client";

import React from "react";
import { Moon, Plus, Sun, Tags, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

interface NavbarProps {
  onOpenAddTransaction: () => void;
  onOpenCategoryManager: () => void;
}

export function Navbar({
  onOpenAddTransaction,
  onOpenCategoryManager,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight sm:text-lg">
              CatatanKeuangan
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Pencatat Pemasukan &amp; Pengeluaran Harian
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCategoryManager}
            className="gap-1.5"
          >
            <Tags className="h-4 w-4" />
            <span className="hidden sm:inline">Kategori</span>
          </Button>

          <Button
            size="sm"
            onClick={onOpenAddTransaction}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Transaksi</span>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
            title={
              theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}