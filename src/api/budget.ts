import api from "./axios";
import type { Budget } from "../types";

// get budgets
export const getBudgets = async () => {
  const response = await api.get<Budget[]>("/budgets");
  return response.data;
};

// create budgets
export const createBudget = async (
  category_id: number,
  limit_amount: number,
  month: number,
  year: number,
) => {
  const response = await api.post<Budget>("/budgets", {
    category_id,
    limit_amount,
    month,
    year,
  });
  return response.data;
};

// edit budgets
export const updateBudget = async (
  id: number,
  limit_amount: number,
  month: number,
  year: number,
) => {
  const response = await api.put<Budget>(`/budgets/${id}`, {
    limit_amount,
    month,
    year,
  });
  return response.data;
};

// delete budgets
export const deleteBudget = async (id: number) => {
  const response = await api.delete(`/budgets/${id}`);
  return response.data;
};
