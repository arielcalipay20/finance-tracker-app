import { useState, useEffect } from "react";
import type { Category } from "../../types";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../api/category";

export default function useCategory() {
  // state
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      const data = await getCategories();
      setCategories(data);
      setLoading(false);
    };
    fetchCategories();
  }, []);

  // add category
  const addCategory = async (name: string, type: "income" | "expense") => {
    const newCategory = await createCategory(name, type);
    setCategories((prevCategories) => [...prevCategories, newCategory]);
  };

  // update category
  const editCategory = async (
    id: number,
    name: string,
    type: "income" | "expense",
  ) => {
    const updatedCategory = await updateCategory(id, name, type);
    setCategories((prevCategories) =>
      prevCategories.map((category) =>
        category.id === id ? updatedCategory : category,
      ),
    );
  };

  // delete category
  const removeCategory = async (id: number) => {
    await deleteCategory(id);
    setCategories((prevCategories) =>
      prevCategories.filter((category) => category.id !== id),
    );
  };

  return { categories, loading, addCategory, editCategory, removeCategory };
}
