import { useState, useEffect } from "react";
import type { Transaction } from "../../types";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../../api/transaction";

export default function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      // set loading true
      setLoading(true);
      // get data
      const data = await getTransactions();
      // set to transactions state
      setTransactions(data);
      // set loading false
      setLoading(false);
    };
    fetchTransactions();
  }, []);

  const addTransaction = async (
    categoryId: number,
    amount: number,
    note: string,
    transactionDate: Date,
  ) => {
    const newTransaction = await createTransaction(
      categoryId,
      amount,
      note,
      transactionDate,
    );
    setTransactions((prevTransactions) => [
      ...prevTransactions,
      newTransaction,
    ]);
  };

  const editTransaction = async (
    id: number,
    amount: number,
    note: string,
    transactionDate: Date,
  ) => {
    const updatedTransaction = await updateTransaction(
      id,
      amount,
      note,
      transactionDate,
    );
    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction.id === id ? updatedTransaction : transaction,
      ),
    );
  };

  const removeTransaction = async (id: number) => {
    await deleteTransaction(id);
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id),
    );
  };

  return {
    transactions,
    loading,
    addTransaction,
    editTransaction,
    removeTransaction,
  };
}
