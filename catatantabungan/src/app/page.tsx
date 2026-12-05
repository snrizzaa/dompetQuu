"use client";

import React, { useState } from "react";
import { CategoryManager } from "@/components/category-manager";
import { ExpensePieChart } from "@/components/expense-pie-chart";
import { Navbar } from "@/components/navbar";
import { SummaryCards } from "@/components/summary-cards";
import { TransactionFormDialog } from "@/components/transaction-form-dialog";
import { TransactionList } from "@/components/transaction-list";
import { Transaction } from "@/types/finance";

export default function HomePage() {
  const [isTxDialogOpen, setIsTxDialogOpen] = useState<boolean>(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] =
    useState<boolean>(false);

  const handleOpenAddTransaction = () => {
    setEditingTransaction(null);
    setIsTxDialogOpen(true);
  };

  const handleOpenEditTransaction = (tx: Transaction) => {
    setEditingTransaction(tx);
    setIsTxDialogOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar
        onOpenAddTransaction={handleOpenAddTransaction}
        onOpenCategoryManager={() => setIsCategoryDialogOpen(true)}
      />

      <main className="container flex-1 space-y-6 py-6">
        <SummaryCards />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ExpensePieChart />
          </div>
          <div className="lg:col-span-7">
            <TransactionList onEditTransaction={handleOpenEditTransaction} />
          </div>
        </div>
      </main>

      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        Data tersimpan otomatis secara lokal di browser Anda (localStorage).
      </footer>

      <TransactionFormDialog
        open={isTxDialogOpen}
        onOpenChange={(open) => {
          setIsTxDialogOpen(open);
          if (!open) setEditingTransaction(null);
        }}
        editingTransaction={editingTransaction}
        onOpenCategoryManager={() => setIsCategoryDialogOpen(true)}
      />

      <CategoryManager
        open={isCategoryDialogOpen}
        onOpenChange={setIsCategoryDialogOpen}
      />
    </div>
  );
}