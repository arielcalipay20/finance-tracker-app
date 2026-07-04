export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Category {
  id: number;
  user_id: number;
  name: string;
  type: "income" | "expense";
}

export interface Transaction {
  id: number;
  user_id: number;
  category_id: number;
  type: "income" | "expense";
  amount: number;
  note: string | null;
  transaction_date: string;
  category: Category;
}

export interface Budget {
  id: number;
  user_id: number;
  category_id: number;
  limit_amount: number;
  month: number;
  year: number;
  category: Category;
}
