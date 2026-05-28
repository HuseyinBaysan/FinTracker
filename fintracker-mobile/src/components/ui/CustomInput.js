import React from "react";
import { View, TextInput, Text, StyleSheet } from "react-native";
import { colors, spacing, radii } from "../../theme/theme";

const CustomInput = ({ label, error, secureTextEntry, style, ...props }) => {
  return (
    <View style={[styles.container, style]}>
      {/* Eğer label prop'u verildiyse göster */}
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        style={[
          styles.input,
          error && styles.inputError, // Hata varsa kırmızı border ekle
        ]}
        placeholderTextColor={colors.textSecondary}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none" // E-posta ve şifre girişlerinde ilk harfin büyümesini engeller
        {...props}
      />

      {/* Eğer error prop'u verildiyse altında kırmızı mesaj göster */}
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.m,
    width: "100%",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.m,
    paddingHorizontal: spacing.m,
    paddingVertical: 14, // Dokunmatik alan genişliği
    fontSize: 16,
    color: colors.text,
  },
  inputError: {
    borderColor: colors.error,
    borderWidth: 1.5,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginTop: spacing.xs,
    fontWeight: "500",
  },
});

export default CustomInput;
