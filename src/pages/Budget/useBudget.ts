import { useState, useEffect } from "react";
import type { Budget } from "../../types";
import {
  getBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
} from "../../api/budget";

export default function useBudget() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // fetch budget
  useEffect(() => {
    const fetchBudgets = async () => {
      setLoading(true);
      const data = await getBudgets();
      setBudgets(data);
      setLoading(false);
    };
    fetchBudgets();
  }, []);

  // add budget
  const addBudget = async (
    category_id: number,
    limit_amount: number,
    month: number,
    year: number,
  ) => {
    const newBudget = await createBudget(
      category_id,
      limit_amount,
      month,
      year,
    );
    setBudgets((prevBudgets) => [...prevBudgets, newBudget]);
  };

  // update budget
  const editBudget = async (
    id: number,
    limit_amount: number,
    month: number,
    year: number,
  ) => {
    const updatedBudget = await updateBudget(id, limit_amount, month, year);
    setBudgets((prevBudgets) =>
      prevBudgets.map((budget) => (budget.id === id ? updatedBudget : budget)),
    );
  };

  // delete budget
  const removeBudget = async (id: number) => {
    await deleteBudget(id);
    setBudgets((prevBudgets) =>
      prevBudgets.filter((budget) => budget.id !== id),
    );
  };

  return { budgets, loading, addBudget, editBudget, removeBudget };
}
