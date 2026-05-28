import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import CustomInput from "../../components/ui/CustomInput";
import CustomButton from "../../components/ui/CustomButton";
import { useCategoryStore } from "../../store/useCategoryStore";
import { colors, spacing, radii } from "../../theme/theme";

const CategoryManager = () => {
  const [newCategoryName, setNewCategoryName] = useState("");
  const [type, setType] = useState("EXPENSE"); // YENİ: Kategori türü (Varsayılan Gider)

  const { categories, fetchCategories, addCategory, isLoading, error } =
    useCategoryStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;
    try {
      // YENİ: Artık backend'e sadece name değil, type bilgisini de yolluyoruz
      await addCategory({ name: newCategoryName, type });
      setNewCategoryName("");
    } catch (err) {
      console.log("Kategori ekleme hatası:", err);
    }
  };

  const filteredCategories = categories.filter((cat) => cat.type === type);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Kategorilerim</Text>

      {/* YENİ: Gelir / Gider Seçici */}
      <View style={styles.typeSelector}>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "EXPENSE" && styles.expenseActive,
          ]}
          onPress={() => setType("EXPENSE")}
        >
          <Text
            style={[styles.typeText, type === "EXPENSE" && styles.activeText]}
          >
            Gider
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.typeButton, type === "INCOME" && styles.incomeActive]}
          onPress={() => setType("INCOME")}
        >
          <Text
            style={[styles.typeText, type === "INCOME" && styles.activeText]}
          >
            Gelir
          </Text>
        </TouchableOpacity>
      </View>

      {/* Kategori Ekleme Formu */}
      <View style={styles.addCategoryRow}>
        <View style={styles.inputContainer}>
          <CustomInput
            placeholder="Örn: Market, Fatura..."
            value={newCategoryName}
            onChangeText={setNewCategoryName}
            style={{ marginBottom: 0 }}
          />
        </View>
        <View style={styles.buttonContainer}>
          <CustomButton
            title="Ekle"
            onPress={handleAddCategory}
            isLoading={isLoading}
          />
        </View>
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* Mevcut Kategoriler Listesi */}
      {filteredCategories.length === 0 && !isLoading ? (
        <Text style={styles.emptyText}>
          Bu türde henüz bir kategori oluşturmadınız.
        </Text>
      ) : (
        <View style={styles.listContainer}>
          {filteredCategories.map((cat) => {
            // Gelir ve gidere göre dinamik renk ayarlaması
            const isIncome = cat.type === "INCOME";
            const catColor = isIncome ? colors.success : colors.error;

            return (
              <View key={cat.id} style={styles.categoryItem}>
                <View
                  style={[
                    styles.iconPlaceholder,
                    { backgroundColor: catColor + "20" },
                  ]}
                >
                  <Text style={[styles.iconText, { color: catColor }]}>
                    {cat.name.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.categoryName}>{cat.name}</Text>
                  <Text style={styles.categoryType}>
                    {isIncome ? "Gelir Kategorisi" : "Gider Kategorisi"}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: colors.surface,
    padding: spacing.l,
    borderRadius: radii.l,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: spacing.l,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.m,
  },
  // Kategori Tipi Seçici Stilleri
  typeSelector: {
    flexDirection: "row",
    marginBottom: spacing.m,
    backgroundColor: colors.background,
    borderRadius: radii.m,
    padding: 4,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 8,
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
  // Form Stilleri
  addCategoryRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.m,
  },
  inputContainer: {
    flex: 2,
    marginRight: spacing.s,
  },
  buttonContainer: {
    flex: 1,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    marginBottom: spacing.s,
  },
  emptyText: {
    color: colors.textSecondary,
    fontStyle: "italic",
    fontSize: 14,
    marginTop: spacing.m,
  },
  // Liste Stilleri
  listContainer: {
    marginTop: spacing.s,
  },
  categoryItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: radii.round,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.m,
  },
  iconText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  categoryType: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default CategoryManager;
