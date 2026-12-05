"use client";

import React, { useMemo } from "react";
import { ArrowDownCircle, ArrowUpCircle, Scale } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinance } from "@/context/finance-context";
import {
  formatBulanIndonesia,
  formatRupiah,
  getCurrentMonthString,
} from "@/lib/utils";

export function SummaryCards() {
  const { transactions, isHydrated } = useFinance();
  const currentMonth = getCurrentMonthString();

  const summary = useMemo(() => {
    let pemasukanBulanIni = 0;
    let pengeluaranBulanIni = 0;
    let totalPemasukanSemua = 0;
    let totalPengeluaranSemua = 0;

    for (const tx of transactions) {
      if (tx.jenis === "pemasukan") {
        totalPemasukanSemua += tx.nominal;
        if (tx.tanggal.startsWith(currentMonth)) {
          pemasukanBulanIni += tx.nominal;
        }
      } else {
        totalPengeluaranSemua += tx.nominal;
        if (tx.tanggal.startsWith(currentMonth)) {
          pengeluaranBulanIni += tx.nominal;
        }
      }
    }

    return {
      pemasukanBulanIni,
      pengeluaranBulanIni,
      saldoBulanIni: pemasukanBulanIni - pengeluaranBulanIni,
      saldoKeseluruhan: totalPemasukanSemua - totalPengeluaranSemua,
    };
  }, [transactions, currentMonth]);

  const monthLabel = formatBulanIndonesia(currentMonth);

  return (
    <section aria-label="Ringkasan Keuangan" className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Pemasukan
          </CardTitle>
          <ArrowUpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {isHydrated ? formatRupiah(summary.pemasukanBulanIni) : "Rp 0"}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Periode {monthLabel}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Pengeluaran
          </CardTitle>
          <ArrowDownCircle className="h-5 w-5 text-rose-600 dark:text-rose-400" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
            {isHydrated ? formatRupiah(summary.pengeluaranBulanIni) : "Rp 0"}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Periode {monthLabel}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Saldo Bulan Ini
          </CardTitle>
          <Scale className="h-5 w-5 text-primary" />
        </CardHeader>
        <CardContent>
          <div
            className={`text-2xl font-bold ${
              summary.saldoBulanIni < 0
                ? "text-rose-600 dark:text-rose-400"
                : "text-foreground"
            }`}
          >
            {isHydrated ? formatRupiah(summary.saldoBulanIni) : "Rp 0"}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Total saldo keseluruhan:{" "}
            <span className="font-medium text-foreground">
              {isHydrated ? formatRupiah(summary.saldoKeseluruhan) : "Rp 0"}
            </span>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}