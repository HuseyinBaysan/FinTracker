import React, { useState, useEffect } from "react";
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
  ScrollView,
} from "react-native";
import CustomInput from "../../components/ui/CustomInput";
import CustomButton from "../../components/ui/CustomButton";
import { useTransactionStore } from "../../store/useTransactionStore";
import { useCategoryStore } from "../../store/useCategoryStore";
import { colors, spacing, radii } from "../../theme/theme";

const AddTransactionModal = ({ visible, onClose }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("EXPENSE");
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [formError, setFormError] = useState(""); // YENİ: Form doğrulama hatalarını tutacak

  const { addTransaction, isLoading, error } = useTransactionStore();
  const { categories, fetchCategories } = useCategoryStore();

  useEffect(() => {
    if (visible) {
      fetchCategories();
      setFormError(""); // Modal her açıldığında hataları temizle
    }
  }, [visible, fetchCategories]);

  // YENİ: Gelir/Gider değiştiğinde seçili kategoriyi ve hataları sıfırla
  const handleTypeChange = (newType) => {
    setType(newType);
    setSelectedCategoryId(null);
    setFormError("");
  };

  const handleSave = async () => {
    setFormError(""); // Önceki hataları temizle

    // 1. ZORUNLU ALAN KONTROLÜ: Miktar girilmiş mi?
    if (!amount) {
      setFormError("Lütfen bir miktar girin.");
      return;
    }

    const numericAmount = parseFloat(amount.replace(",", "."));
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setFormError("Lütfen geçerli bir tutar girin.");
      return;
    }

    // 2. ZORUNLU ALAN KONTROLÜ: Kategori seçilmiş mi?
    if (!selectedCategoryId) {
      setFormError("Lütfen bir kategori seçin.");
      return;
    }

    try {
      await addTransaction({
        title,
        amount: numericAmount,
        type,
        categoryId: selectedCategoryId,
      });

      setTitle("");
      setAmount("");
      setType("EXPENSE");
      setSelectedCategoryId(null);
      setFormError("");
      onClose();
    } catch (err) {
      console.log("İşlem ekleme hatası:", err);
    }
  };

  // YENİ: Sadece seçili olan türe (Gelir/Gider) ait kategorileri filtrele
  const filteredCategories = categories.filter((cat) => cat.type === type);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.overlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardView}
          >
            <TouchableWithoutFeedback>
              <View style={styles.modalContainer}>
                <Text style={styles.title}>Yeni İşlem Ekle</Text>

                {/* Form hatası veya Backend hatası varsa kırmızı şekilde göster */}
                {formError || error ? (
                  <Text style={styles.errorText}>{formError || error}</Text>
                ) : null}

                <View style={styles.typeSelector}>
                  <TouchableOpacity
                    style={[
                      styles.typeButton,
                      type === "EXPENSE" && styles.expenseActive,
                    ]}
                    onPress={() => handleTypeChange("EXPENSE")}
                  >
                    <Text
                      style={[
                        styles.typeText,
                        type === "EXPENSE" && styles.activeText,
                      ]}
                    >
                      Gider
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.typeButton,
                      type === "INCOME" && styles.incomeActive,
                    ]}
                    onPress={() => handleTypeChange("INCOME")}
                  >
                    <Text
                      style={[
                        styles.typeText,
                        type === "INCOME" && styles.activeText,
                      ]}
                    >
                      Gelir
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Kategori Seçim Alanı (Yatay Scroll) */}
                <Text style={styles.inputLabel}>
                  Kategori <Text style={{ color: colors.error }}>*</Text>
                </Text>
                <View style={styles.categoryContainer}>
                  {filteredCategories.length === 0 ? (
                    <Text style={styles.noCategoryText}>
                      Bu türde henüz kategori yok.
                    </Text>
                  ) : (
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {filteredCategories.map((cat) => (
                        <TouchableOpacity
                          key={cat.id}
                          style={[
                            styles.chip,
                            selectedCategoryId === cat.id && styles.chipActive,
                          ]}
                          onPress={() => {
                            setSelectedCategoryId(
                              selectedCategoryId === cat.id ? null : cat.id,
                            );
                            setFormError(""); // Bir şey seçilince hatayı sil
                          }}
                        >
                          <Text
                            style={[
                              styles.chipText,
                              selectedCategoryId === cat.id &&
                                styles.chipTextActive,
                            ]}
                          >
                            {cat.name}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  )}
                </View>

                {/* UX: Miktar zorunlu olduğu için formda ilk sıraya aldık */}
                <CustomInput
                  label="Miktar (₺) *"
                  placeholder="Örn: 250.50"
                  value={amount}
                  onChangeText={(val) => {
                    setAmount(val);
                    setFormError("");
                  }}
                  keyboardType="decimal-pad"
                />

                <CustomInput
                  label="Başlık (Opsiyonel)"
                  placeholder="Örn: Migros Alışverişi"
                  value={title}
                  onChangeText={setTitle}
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
                      onPress={handleSave}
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
    justifyContent: "flex-end",
  },
  keyboardView: {
    width: "100%",
  },
  modalContainer: {
    backgroundColor: colors.surface,
    width: "100%",
    padding: spacing.l,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingBottom: spacing.xxl,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.m,
    textAlign: "center",
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.m,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  typeSelector: {
    flexDirection: "row",
    marginBottom: spacing.m,
    backgroundColor: colors.background,
    borderRadius: radii.m,
    padding: 4,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: radii.m,
  },
  typeText: {
    fontWeight: "600",
    color: colors.textSecondary,
  },
  activeText: {
    color: colors.surface,
  },
  expenseActive: {
    backgroundColor: colors.error,
  },
  incomeActive: {
    backgroundColor: colors.success,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  categoryContainer: {
    marginBottom: spacing.m,
    height: 40,
  },
  noCategoryText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontStyle: "italic",
    paddingVertical: 10,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radii.round,
    backgroundColor: colors.background,
    marginRight: spacing.s,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: "center",
  },
  chipActive: {
    backgroundColor: colors.primary + "20",
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: "500",
  },
  chipTextActive: {
    color: colors.primaryDark,
    fontWeight: "bold",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.s,
  },
});

export default AddTransactionModal;
