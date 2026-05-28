import { create } from "zustand";
import {
  fetchTransactionsRequest,
  addTransactionRequest,
  deleteTransactionRequest,
} from "../services/transactionApi";
import { useAuthStore } from "./useAuthStore";

export const useTransactionStore = create((set, get) => ({
  // DİKKAT: transactions dizisi burada tanımlı olmalı!
  transactions: [],
  currentStartDate: null,
  currentEndDate: null,
  isLoading: false,
  error: null,

  fetchTransactions: async (startDate, endDate) => {
    const sDate = startDate !== undefined ? startDate : get().currentStartDate;
    const eDate = endDate !== undefined ? endDate : get().currentEndDate;
    set({ isLoading: true, error: null, currentStartDate: sDate, currentEndDate: eDate });
    try {
      const data = await fetchTransactionsRequest(sDate, eDate);
      set({ transactions: data.data || [], isLoading: false });
    } catch (error) {
      set({
        error:
          error.response?.data?.message ||
          "Harcamalar yüklenirken bir hata oluştu.",
        isLoading: false,
      });
    }
  },

  addTransaction: async (transactionData) => {
    set({ isLoading: true, error: null });
    try {
      await addTransactionRequest(transactionData);
      await get().fetchTransactions();
      await useAuthStore.getState().initialize();
      set({ isLoading: false });
    } catch (error) {
      set({
        error:
          error.response?.data?.message || "İşlem eklenirken bir hata oluştu.",
        isLoading: false,
      });
      throw error;
    }
  },

  deleteTransaction: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await deleteTransactionRequest(id);
      await get().fetchTransactions();
      await useAuthStore.getState().initialize();
      set({ isLoading: false });
    } catch (error) {
      set({
        error:
          error.response?.data?.message || "İşlem silinirken bir hata oluştu.",
        isLoading: false,
      });
      throw error;
    }
  },
}));
