import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTransactionStore } from "../../store/useTransactionStore";
import { useAuthStore } from "../../store/useAuthStore";
import { colors, spacing, radii } from "../../theme/theme";
import { formatCurrency } from "../../utils/format";

const BalanceCard = ({ onEditPress }) => {
  const { transactions } = useTransactionStore();
  const { user } = useAuthStore(); // Gerçek bakiye için user'ı çekiyoruz

  // Gelir ve gider özetleri harcamalardan (transactions) hesaplanmaya devam ediyor
  const income = transactions
    .filter((t) => t.type === "INCOME")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((acc, curr) => acc + curr.amount, 0);

  // ARTIK GERÇEK BAKİYE VERİTABANINDAN (USER) GELİYOR
  const actualBalance = user?.balance || 0;

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Cüzdan Bakiyesi</Text>
        <TouchableOpacity onPress={onEditPress} style={styles.editButton}>
          <Text style={styles.editButtonText}>Güncelle</Text>
        </TouchableOpacity>
      </View>

      {/* YENİ: formatCurrency kullanıldı */}
      <Text style={styles.balance}>₺{formatCurrency(actualBalance)}</Text>

      <View style={styles.row}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Aylık Gelir</Text>
          <Text style={[styles.statValue, { color: colors.success }]}>
            +₺{formatCurrency(income)}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Aylık Gider</Text>
          <Text style={[styles.statValue, { color: colors.error }]}>
            -₺{formatCurrency(expense)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    padding: spacing.l,
    borderRadius: radii.xl,
    width: "100%",
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    marginBottom: spacing.l,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: spacing.xs,
  },
  title: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 14,
  },
  editButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  editButtonText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: "600",
  },
  balance: {
    color: colors.surface,
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: spacing.m,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.2)",
    paddingTop: spacing.m,
  },
  statBox: {
    alignItems: "center",
    flex: 1,
  },
  statLabel: {
    color: "rgba(255, 255, 255, 0.8)",
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default BalanceCard;
