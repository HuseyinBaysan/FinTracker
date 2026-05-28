import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { colors, spacing, radii } from "../../theme/theme";
import { formatCurrency } from "../../utils/format";

const TransactionCard = ({
  id,
  title,
  amount,
  type,
  date,
  categoryName,
  onDelete,
}) => {
  const isIncome = type === "INCOME";

  // 1. Kategori yoksa "Genel" yazsın
  const displayCategory = categoryName || "Genel";

  // 2. Başlık yoksa boş kalsın
  const displayTitle = title || "";

  // Silme Onay Kutusu
  const handleDeletePress = () => {
    Alert.alert(
      "İşlemi Sil",
      "Bu işlemi silmek istediğinize emin misiniz? Bakiye güncellenecektir.",
      [
        { text: "İptal", style: "cancel" },
        { text: "Sil", style: "destructive", onPress: () => onDelete(id) },
      ],
    );
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onLongPress={handleDeletePress} // Basılı tutunca silme alerti çıkar
      delayLongPress={500}
    >
      <View style={styles.leftSection}>
        <View
          style={[
            styles.iconPlaceholder,
            {
              backgroundColor: isIncome
                ? colors.success + "20"
                : colors.expense + "20",
            },
          ]}
        >
          {/* İkon harfi artık Kategoriden geliyor */}
          <Text style={styles.iconText}>
            {displayCategory.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View>
          {/* Ana yerleşim artık Kategori */}
          <Text style={styles.title}>{displayCategory}</Text>

          {/* Alt yerleşim Başlık (Eğer başlık boşsa bu alanı hiç renderlama) */}
          {displayTitle ? (
            <Text style={styles.category}>{displayTitle}</Text>
          ) : null}
        </View>
      </View>

      <View style={styles.rightSection}>
        <Text
          style={[
            styles.amount,
            { color: isIncome ? colors.success : colors.expense },
          ]}
        >
          {isIncome ? "+" : "-"}₺{formatCurrency(Math.abs(amount))}
        </Text>
        <Text style={styles.date}>
          {new Date(date).toLocaleDateString("tr-TR")}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.surface,
    padding: spacing.m,
    borderRadius: radii.l,
    marginBottom: spacing.s,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: radii.round,
    justifyContent: "center",
    alignItems: "center",
    marginRight: spacing.m,
  },
  iconText: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  // Kategori (Üstteki ana yazı)
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  // Başlık (Alttaki detay yazısı)
  category: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  rightSection: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 16,
    fontWeight: "bold",
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});

export default TransactionCard;
