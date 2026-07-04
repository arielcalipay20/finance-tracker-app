import api from "./axios";
import type { Category } from "../types";

// get categories
export const getCategories = async () => {
  const response = await api.get<Category[]>("/categories");
  return response.data;
};

// create category
export const createCategory = async (
  name: string,
  type: "income" | "expense",
) => {
  const response = await api.post<Category>("/categories", {
    name,
    type,
  });
  return response.data;
};

// update category
export const updateCategory = async (
  id: number,
  name: string,
  type: "income" | "expense",
) => {
  const response = await api.put<Category>(`/categories/${id}`, { name, type });
  return response.data;
};

// delete category
export const deleteCategory = async (id: number) => {
  const response = await api.delete<Category>(`/categories/${id}`);
  return response.data;
};
