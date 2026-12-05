"use client";

import React, { useMemo } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { PieChart as PieChartIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useFinance } from "@/context/finance-context";
import {
  formatBulanIndonesia,
  formatRupiah,
  getCurrentMonthString,
} from "@/lib/utils";

interface ChartItem {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    payload: ChartItem;
  }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-md">
      <div className="flex items-center gap-2 font-semibold">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: item.color }}
        />
        <span>{item.name}</span>
      </div>
      <div className="mt-1 text-xs text-muted-foreground">
        {formatRupiah(item.value)} ({item.percentage.toFixed(1)}%)
      </div>
    </div>
  );
}

export function ExpensePieChart() {
  const { transactions, getCategoryById, isHydrated } = useFinance();
  const currentMonth = getCurrentMonthString();

  const chartData = useMemo<ChartItem[]>(() => {
    const monthlyExpenses = transactions.filter(
      (tx) =>
        tx.jenis === "pengeluaran" && tx.tanggal.startsWith(currentMonth)
    );

    const grouped = new Map<string, number>();
    let total = 0;

    for (const tx of monthlyExpenses) {
      grouped.set(tx.kategoriId, (grouped.get(tx.kategoriId) ?? 0) + tx.nominal);
      total += tx.nominal;
    }

    if (total === 0) return [];

    const items: ChartItem[] = [];
    grouped.forEach((value, kategoriId) => {
      const category = getCategoryById(kategoriId);
      items.push({
        name: category ? category.nama : "Kategori Terhapus",
        value,
        color: category ? category.warna : "#94a3b8",
        percentage: (value / total) * 100,
      });
    });

    return items.sort((a, b) => b.value - a.value);
  }, [transactions, currentMonth, getCategoryById]);

  const monthLabel = formatBulanIndonesia(currentMonth);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <PieChartIcon className="h-4 w-4 text-primary" />
          <span>Pengeluaran per Kategori</span>
        </CardTitle>
        <CardDescription>Distribusi pengeluaran {monthLabel}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        {!isHydrated || chartData.length === 0 ? (
          <div className="flex h-[280px] flex-col items-center justify-center rounded-lg border border-dashed text-center p-4">
            <PieChartIcon className="mb-2 h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm font-medium text-muted-foreground">
              Belum ada data pengeluaran bulan ini
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Catat pengeluaran pertama Anda untuk melihat grafik kategori.
            </p>
          </div>
        ) : (
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={88}
                  paddingAngle={2}
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  height={48}
                  formatter={(value: string) => (
                    <span className="text-xs text-foreground">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}