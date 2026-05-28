import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import CustomInput from "../../components/ui/CustomInput";
import CustomButton from "../../components/ui/CustomButton";
import { useAuthStore } from "../../store/useAuthStore";
import { spacing, colors } from "../../theme/theme";

const RegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { register, isLoading, error } = useAuthStore();

  const handleRegister = () => {
    if (!name || !email || !password) return;
    register(name, email, password);
  };

  return (
    <View style={styles.container}>
      {error && <Text style={styles.errorText}>{error}</Text>}

      <CustomInput
        label="Ad Soyad"
        placeholder="Adınız Soyadınız"
        value={name}
        onChangeText={setName}
      />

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
        title="Hesap Oluştur"
        onPress={handleRegister}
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

export default RegisterForm;
