import { useState, type FormEvent } from "react";
import useBudget from "./useBudget";
import axios from "axios";
import { toNumber, toNumberAbsolute, toString } from "../../utils/convertTypes";
import type { Budget } from "../../types";

export default function BudgetPage() {
  const { budgets, loading, addBudget, editBudget, removeBudget } = useBudget();

  // form state for submit
  const [categoryId, setCategoryId] = useState<string>("");
  const [limitAmount, setLimitAmount] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  // form state for edit
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editLimitAmount, setEditLimitAmount] = useState<string>("");
  const [editMonth, setEditMonth] = useState<string>("");
  const [editYear, setEditYear] = useState<string>("");
  const [editError, setEditError] = useState<string | null>(null);

  // add budget on form
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      //
      await addBudget(
        toNumber(categoryId),
        toNumber(limitAmount),
        toNumber(month),
        toNumber(year),
      );
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again!");
      }
    }
  };

  // for handle edit
  const handleEditClick = (budget: Budget) => {
    setEditingId(budget.id);
    setEditLimitAmount(toString(budget.limit_amount));
    setEditMonth(toString(budget.month));
    setEditYear(toString(budget.year));
  };

  // for edit budget on form
  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    try {
      //
      await editBudget(
        toNumberAbsolute(editingId),
        toNumber(editLimitAmount),
        toNumber(editMonth),
        toNumber(editYear),
      );
      setEditingId(null);
      setEditLimitAmount("");
      setEditMonth("");
      setEditYear("");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setEditError(err.response.data.message);
      } else {
        setEditError("Something went wrong. Please try again!");
      }
    }
  };

  // for deleting budget
  const handleDelete = async (id: number) => {
    try {
      await removeBudget(id);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again!");
      }
    }
  };

  // loading ui
  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <>
      <button onClick={() => {}}>Add</button>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={categoryId}
          placeholder="category id"
          onChange={(e) => setCategoryId(e.target.value)}
        />
        <input
          type="number"
          value={limitAmount}
          placeholder="limit amount"
          onChange={(e) => setLimitAmount(e.target.value)}
        />
        <input
          type="number"
          value={month}
          placeholder="month"
          onChange={(e) => setMonth(e.target.value)}
        />
        <input
          type="number"
          value={year}
          placeholder="year"
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit">Submit</button>
        <p>{error}</p>
      </form>
      <form onSubmit={handleSave}>
        <input
          type="number"
          value={editLimitAmount}
          onChange={(e) => setEditLimitAmount(e.target.value)}
        />
        <input
          type="number"
          value={editMonth}
          onChange={(e) => setEditMonth(e.target.value)}
        />
        <input
          type="number"
          value={editYear}
          onChange={(e) => setEditYear(e.target.value)}
        />
        <button type="submit">Update</button>
        <p>{editError}</p>
      </form>
      {budgets.map((budget) => (
        <div key={budget.id}>
          <p>{budget.limit_amount}</p>
          <p>{budget.month}</p>
          <p>{budget.year}</p>
          <div>
            <button onClick={() => handleEditClick(budget)}>Edit</button>
            <button onClick={() => handleDelete(budget.id)}>Delete</button>
          </div>
        </div>
      ))}
    </>
  );
}
