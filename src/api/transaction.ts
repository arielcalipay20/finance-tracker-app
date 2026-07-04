import api from "./axios";
import type { Transaction } from "../types";

// get transactions
export const getTransactions = async () => {
  const response = await api.get<Transaction[]>("/transactions");
  return response.data;
};

// create transaction
export const createTransaction = async (
  category_id: number,
  amount: number,
  note: string,
  transaction_date: Date,
) => {
  const response = await api.post<Transaction>("/transactions", {
    category_id,
    amount,
    note,
    transaction_date,
  });
  return response.data;
};

// update transaction
export const updateTransaction = async (
  id: number,
  amount: number,
  note: string,
  transaction_date: Date,
) => {
  const response = await api.put<Transaction>(`/transactions/${id}`, {
    amount,
    note,
    transaction_date,
  });
  return response.data;
};

// delete transaction
export const deleteTransaction = async (id: number) => {
  const response = await api.delete(`/transactions/${id}`);
  return response.data;
};
