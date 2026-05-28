import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  loginRequest,
  registerRequest,
  getMeRequest,
  updateBalanceRequest,
} from "../services/authApi";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isInitialized: false,

  // Uygulama açıldığında çalışır
  initialize: async () => {
    try {
      const token = await AsyncStorage.getItem("userToken");
      if (token) {
        // Token varsa, arka planda kullanıcının güncel bakiyesini ve bilgilerini çek
        const data = await getMeRequest();
        set({ token, user: data.data, isInitialized: true });
      } else {
        set({ isInitialized: true });
      }
    } catch (error) {
      // Token geçersizse veya sunucu hatası varsa temizle
      set({ isInitialized: true, token: null, user: null });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const data = await loginRequest(email, password);
      const { user, token } = data.data;

      await AsyncStorage.setItem("userToken", token);
      set({ user, token, isLoading: false });
    } catch (error) {
      set({
        error:
          error.response?.data?.message ||
          "Giriş yapılamadı. Bağlantıyı kontrol edin.",
        isLoading: false,
      });
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      await registerRequest({ name, email, password });

      const loginData = await loginRequest(email, password);
      const { user, token } = loginData.data;

      await AsyncStorage.setItem("userToken", token);
      set({ user, token, isLoading: false });
    } catch (error) {
      set({
        error: error.response?.data?.message || "Kayıt işlemi başarısız.",
        isLoading: false,
      });
    }
  },

  // YENİ: Bakiyeyi manuel güncelleme fonksiyonu
  updateBalance: async (newBalance) => {
    set({ isLoading: true, error: null });
    try {
      const data = await updateBalanceRequest(newBalance);
      set({ user: data.data, isLoading: false }); // Güncel user bilgisini state'e yaz
    } catch (error) {
      set({
        error: error.response?.data?.message || "Bakiye güncellenemedi.",
        isLoading: false,
      });
      throw error; // UI tarafında modalı açık tutmak veya hata göstermek için fırlatıyoruz
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem("userToken");
    set({ user: null, token: null });
  },
}));
