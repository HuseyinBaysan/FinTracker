import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { colors, spacing, radii } from "../../theme/theme";

const CustomButton = ({
  title,
  onPress,
  variant = "primary", // 'primary' veya 'outline' olabilir
  isLoading = false,
  disabled = false,
  style,
}) => {
  const isPrimary = variant === "primary";
  const isOutline = variant === "outline";

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isLoading} // Yüklenirken veya disabled iken tıklanmayı kapat
      style={[
        styles.button,
        isPrimary && styles.primaryBg,
        isOutline && styles.outlineBg,
        (disabled || isLoading) && styles.disabled,
        style,
      ]}
      activeOpacity={0.8} // Tıklama animasyonu
    >
      {isLoading ? (
        <ActivityIndicator
          color={isPrimary ? colors.surface : colors.primary}
        />
      ) : (
        <Text
          style={[
            styles.text,
            isPrimary && styles.primaryText,
            isOutline && styles.outlineText,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: spacing.l,
    borderRadius: radii.m,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  primaryBg: {
    backgroundColor: colors.primary,
  },
  outlineBg: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  primaryText: {
    color: colors.surface,
    fontWeight: "bold",
    fontSize: 16,
  },
  outlineText: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 16,
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});

export default CustomButton;
