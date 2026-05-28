import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// DİKKAT: Telefonla test yaparken localhost ÇALIŞMAZ!
// .env dosyasına kendi bilgisayarının yerel Wi-Fi IP adresini yaz
const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor: Her istekten önce çalışır ve token varsa Header'a ekler
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);
