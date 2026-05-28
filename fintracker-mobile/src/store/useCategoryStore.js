import { create } from "zustand";
import {
  fetchCategoriesRequest,
  addCategoryRequest,
} from "../services/categoryApi";

export const useCategoryStore = create((set, get) => ({
  categories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await fetchCategoriesRequest();
      set({ categories: data.data, isLoading: false });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Kategoriler yüklenemedi.",
        isLoading: false,
      });
    }
  },

  // DİKKAT: categoryData objesi (içinde name ve type var) olduğu gibi api'ye iletiliyor
  addCategory: async (categoryData) => {
    set({ isLoading: true, error: null });
    try {
      await addCategoryRequest(categoryData);
      await get().fetchCategories();
      set({ isLoading: false });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Kategori eklenemedi.",
        isLoading: false,
      });
      throw error;
    }
  },
}));
