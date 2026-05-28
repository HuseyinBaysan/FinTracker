import { api } from "./api";

// Giriş Yapma İsteği
export const loginRequest = async (email, password) => {
  const response = await api.post("/users/login", { email, password });
  return response.data; // { status: 'success', data: { user, token } } döner
};

// Kayıt Olma İsteği
export const registerRequest = async (userData) => {
  const response = await api.post("/users/register", userData);
  return response.data;
};

// Kullanıcının güncel bilgilerini (ve bakiyesini) getiren istek
export const getMeRequest = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

// Kullanıcının bakiyesini manuel güncelleyen istek
export const updateBalanceRequest = async (balance) => {
  const response = await api.put("/users/balance", { balance });
  return response.data;
};
