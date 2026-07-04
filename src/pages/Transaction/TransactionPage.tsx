import { useState } from "react";
import { toInputDate, toNumber, toString } from "../../utils/convertTypes";
import useTransactions from "./useTransactions";
import type { Transaction } from "../../types";
import axios from "axios";

export default function TransactionPage() {
  const [categoryId, setCategoryId] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [note, setNote] = useState<string>("");
  const [transactionDate, setTransactionDate] = useState(new Date());
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editAmount, setEditAmount] = useState<string>("");
  const [editNote, setEditNote] = useState<string>("");
  const [editTransactionDate, setEditTransactionDate] = useState(new Date());

  const {
    transactions,
    loading,
    addTransaction,
    editTransaction,
    removeTransaction,
  } = useTransactions();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addTransaction(
        toNumber(categoryId),
        toNumber(amount),
        note,
        transactionDate,
      );
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again!");
      }
    }
  };

  const handleEditClick = (transaction: Transaction) => {
    setEditingId(transaction.id);
    setEditAmount(toString(transaction.amount));
    setEditNote(transaction.note ?? "");
    setEditTransactionDate(new Date(transaction.transaction_date));
  };

  const handleSave = async (id: number) => {
    try {
      await editTransaction(
        id,
        toNumber(editAmount),
        editNote,
        editTransactionDate,
      );
      setEditingId(null);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again!");
      }
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await removeTransaction(id);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong. Please try again!");
      }
    }
  };

  if (loading) {
    return <p>Loading....</p>;
  }

  return (
    <>
      <table>
        <tbody>
          {transactions?.map((transaction) => {
            return (
              <tr key={transaction.id}>
                {editingId === transaction.id ? (
                  <>
                    <td>
                      <input
                        type="number"
                        value={editAmount}
                        onChange={(e) => setEditAmount(e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                      />
                    </td>
                    <td>{transaction.type}</td>
                    <td>
                      <input
                        type="date"
                        value={toInputDate(editTransactionDate)}
                        onChange={(e) =>
                          setEditTransactionDate(new Date(e.target.value))
                        }
                      />
                    </td>
                    <td>
                      <button onClick={() => handleSave(transaction.id)}>
                        Save
                      </button>
                      <button onClick={() => setEditingId(null)}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{transaction.amount}</td>
                    <td>{transaction.note}</td>
                    <td>{transaction.type}</td>
                    <td>{transaction.transaction_date}</td>
                    <td>
                      <button onClick={() => handleEditClick(transaction)}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(transaction.id)}>
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={categoryId}
          placeholder="category id"
          onChange={(e) => setCategoryId(e.target.value)}
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="text"
          value={note}
          placeholder="note"
          onChange={(e) => setNote(e.target.value)}
        />
        <input
          type="date"
          value={toInputDate(transactionDate)}
          onChange={(e) => setTransactionDate(new Date(e.target.value))}
        />
        <button type="submit">Submit</button>
        <p>{error}</p>
      </form>
    </>
  );
}
