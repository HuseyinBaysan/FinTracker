import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { PieChart } from "react-native-chart-kit";
import { useTransactionStore } from "../../store/useTransactionStore";
import { colors, spacing, radii } from "../../theme/theme";

const screenWidth = Dimensions.get("window").width;

const CategoryPieChart = () => {
  // YENİ VE GÜVENLİ VERİ ÇEKME YÖNTEMİ
  const transactions = useTransactionStore((state) => state.transactions) || [];

  const expenses = transactions.filter((t) => t.type === "EXPENSE");

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const categoryTotals = expenses.reduce((acc, curr) => {
    const catName = curr.category?.name || "Genel";
    if (!acc[catName]) acc[catName] = 0;
    acc[catName] += curr.amount;
    return acc;
  }, {});

  const chartColors = [
    "#F43F5E",
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#8B5CF6",
    "#EC4899",
  ];

  const chartData = Object.keys(categoryTotals)
    .map((key, index) => {
      const amount = categoryTotals[key];
      const percentage =
        totalExpense > 0 ? parseFloat(((amount / totalExpense) * 100).toFixed(1)) : 0;

      return {
        name: key,
        amount: amount,
        percentage: percentage,
        color: chartColors[index % chartColors.length],
        legendFontColor: colors.textSecondary,
        legendFontSize: 12,
      };
    })
    .sort((a, b) => b.amount - a.amount);

  if (chartData.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Henüz grafik çizilebilecek bir gideriniz bulunmuyor.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Harcama Dağılımı</Text>
      <PieChart
        data={chartData}
        width={screenWidth - spacing.l * 2}
        height={220}
        chartConfig={{
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor={"percentage"}
        backgroundColor={"transparent"}
        paddingLeft={"0"}
        center={[(screenWidth - spacing.l * 2) / 4, 0]}
        absolute
        hasLegend={false}
      />
      <View style={styles.legendContainer}>
        {chartData.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>
              {item.name} - %{item.percentage} ({item.amount} ₺)
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.l,
    borderRadius: radii.xl,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: spacing.l,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.m,
    alignSelf: "flex-start",
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    color: colors.textSecondary,
    fontStyle: "italic",
    textAlign: "center",
  },
  legendContainer: {
    marginTop: spacing.m,
    width: "100%",
    paddingHorizontal: spacing.s,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.s,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: spacing.s,
  },
  legendText: {
    fontSize: 14,
    color: colors.text,
  },
});

export default CategoryPieChart;
