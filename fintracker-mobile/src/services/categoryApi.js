import { api } from "./api";

export const fetchCategoriesRequest = async () => {
  const response = await api.get("/categories");
  return response.data;
};

// DİKKAT: Burası categoryData objesini tam almalı
export const addCategoryRequest = async (categoryData) => {
  const response = await api.post("/categories", categoryData);
  return response.data;
};
