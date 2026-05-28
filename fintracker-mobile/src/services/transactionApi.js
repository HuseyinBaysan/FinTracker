import { api } from "./api";

export const fetchTransactionsRequest = async (startDate, endDate) => {
  let url = "/transactions";
  if (startDate && endDate) {
    url += `?startDate=${startDate}&endDate=${endDate}`;
  }
  const response = await api.get(url);
  return response.data;
};

export const addTransactionRequest = async (transactionData) => {
  const response = await api.post("/transactions", transactionData);
  return response.data;
};

export const deleteTransactionRequest = async (id) => {
  const response = await api.delete(`/transactions/${id}`);
  return response.data;
};
