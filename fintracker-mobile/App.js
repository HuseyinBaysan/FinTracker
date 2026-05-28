import React, { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthStore } from "./src/store/useAuthStore";
import { colors } from "./src/theme/theme";

// Sayfalarımız
import LoginScreen from "./src/pages/Auth/LoginScreen";
import RegisterScreen from "./src/pages/Auth/RegisterScreen";
import HomeScreen from "./src/pages/Main/HomeScreen";
import SettingsScreen from "./src/pages/Main/SettingsScreen";
import AnalyticsScreen from "./src/pages/Main/AnalyticsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  // Zustand Store'dan durumları ve aksiyonları çekiyoruz
  const { token, isInitialized, initialize } = useAuthStore();

  // 1. Uygulama ilk açıldığında çalışır ve hafızada Token var mı diye bakar
  useEffect(() => {
    initialize();
  }, [initialize]);

  // 2. Hafızadan Token okunurken (AsyncStorage) kullanıcıya beyaz ekran yerine şık bir yüklenme animasyonu gösteririz
  if (!isInitialized) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  // 3. Korumalı Rota Mantığı (Conditional Routing)
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          /* KULLANICI GİRİŞ YAPMIŞSA: Sadece Main (Ana) ekranları görebilir */
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Analytics" component={AnalyticsScreen} />
          </>
        ) : (
          /* KULLANICI GİRİŞ YAPMAMIŞSA: Sadece Auth (Giriş/Kayıt) ekranlarını görebilir */
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
