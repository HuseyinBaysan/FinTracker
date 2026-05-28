import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import CustomInput from "../../components/ui/CustomInput";
import CustomButton from "../../components/ui/CustomButton";
import { useAuthStore } from "../../store/useAuthStore";
import { spacing, colors } from "../../theme/theme";

const LoginForm = () => {
  // Yerel State (Sadece inputları tutar)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Global State (Zustand'dan eylemleri ve durumları çeker)
  const { login, isLoading, error } = useAuthStore();

  const handleLogin = () => {
    if (!email || !password) return; // Basit validasyon
    login(email, password);
  };

  return (
    <View style={styles.container}>
      {/* Backend'den gelen hata mesajı varsa göster */}
      {error && <Text style={styles.errorText}>{error}</Text>}

      <CustomInput
        label="E-posta Adresi"
        placeholder="ornek@banka.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <CustomInput
        label="Şifre"
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <CustomButton
        title="Giriş Yap"
        onPress={handleLogin}
        isLoading={isLoading}
        style={{ marginTop: spacing.m }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.m,
    textAlign: "center",
    fontWeight: "500",
  },
});

export default LoginForm;
