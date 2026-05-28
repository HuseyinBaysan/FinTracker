import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import CustomInput from "../../components/ui/CustomInput";
import CustomButton from "../../components/ui/CustomButton";
import { useAuthStore } from "../../store/useAuthStore";
import { colors, spacing, radii } from "../../theme/theme";
import { formatCurrency } from "../../utils/format";

const UpdateBalanceModal = ({ visible, onClose }) => {
  const [balanceStr, setBalanceStr] = useState("");
  const { updateBalance, isLoading, user, error } = useAuthStore();

  const handleUpdate = async () => {
    if (!balanceStr || isNaN(balanceStr.replace(",", "."))) return;
    try {
      const numericBalance = parseFloat(balanceStr.replace(",", "."));
      await updateBalance(numericBalance);
      setBalanceStr("");
      onClose();
    } catch (err) {
      console.log("Bakiye güncelleme hatası:", err);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      {/* Boşluğa tıklandığında klavyeyi kapat */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.overlay}>
          {/* Klavyenin içeriği yukarı itmesi için */}
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardView}
          >
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <Text style={styles.title}>Cüzdan Bakiyesini Güncelle</Text>
                <Text style={styles.subtitle}>
                  Mevcut Bakiye: ₺{formatCurrency(user?.balance || 0)}
                </Text>

                {error && <Text style={styles.errorText}>{error}</Text>}

                <CustomInput
                  label="Yeni Bakiye (₺)"
                  placeholder="Örn: 15000"
                  value={balanceStr}
                  onChangeText={setBalanceStr}
                  keyboardType="decimal-pad"
                />

                <View style={styles.buttonRow}>
                  <View style={{ flex: 1, marginRight: spacing.s }}>
                    <CustomButton
                      title="İptal"
                      variant="outline"
                      onPress={onClose}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: spacing.s }}>
                    <CustomButton
                      title="Kaydet"
                      onPress={handleUpdate}
                      isLoading={isLoading}
                    />
                  </View>
                </View>
              </View>
            </TouchableWithoutFeedback>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.l,
  },
  keyboardView: {
    width: "100%",
  },
  modalContainer: {
    backgroundColor: colors.surface,
    width: "100%",
    padding: spacing.l,
    borderRadius: radii.l,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.l,
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.m,
    fontSize: 12,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.m,
  },
});

export default UpdateBalanceModal;
