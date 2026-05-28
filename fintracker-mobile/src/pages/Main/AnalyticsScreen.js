import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import CategoryPieChart from "../../regions/analytics/CategoryPieChart";
import TransactionList from "../../regions/transactions/TransactionList";
import { colors, spacing, radii } from "../../theme/theme";
import { useAuthStore } from "../../store/useAuthStore";
import { useTransactionStore } from "../../store/useTransactionStore";
import { getCycleDates, formatDateText } from "../../utils/dateUtils";

const AnalyticsScreen = () => {
  const navigation = useNavigation();
  const { user } = useAuthStore();
  const { fetchTransactions } = useTransactionStore();
  
  const [monthOffset, setMonthOffset] = React.useState(0);

  const billingCycleDay = user?.billingCycleDay || 1;
  
  // Create a reference date shifted by monthOffset
  const referenceDate = new Date();
  referenceDate.setMonth(referenceDate.getMonth() + monthOffset);
  
  const { startDate, endDate } = getCycleDates(billingCycleDay, referenceDate);
  const cycleTitle = `${formatDateText(startDate)} - ${formatDateText(endDate)}`;

  React.useEffect(() => {
    fetchTransactions(startDate.toISOString(), endDate.toISOString());
  }, [monthOffset, billingCycleDay]);

  const handlePrevMonth = () => setMonthOffset((prev) => prev - 1);
  const handleNextMonth = () => setMonthOffset((prev) => prev + 1);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>{"< Geri"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analizler</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.monthSelector}>
          <TouchableOpacity onPress={handlePrevMonth} style={styles.arrowButton}>
            <Text style={styles.arrowText}>{"<"}</Text>
          </TouchableOpacity>
          <Text style={styles.monthText}>{cycleTitle}</Text>
          <TouchableOpacity onPress={handleNextMonth} style={styles.arrowButton} disabled={monthOffset >= 0}>
            <Text style={[styles.arrowText, monthOffset >= 0 && { color: colors.border }]}>{">"}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.infoText}>
          Seçilen döneme ait harcamalarınızın kategorilere göre dağılımını buradan inceleyebilirsiniz.
        </Text>

        {/* Pasta Grafik Modülü */}
        <CategoryPieChart />
        
        <View style={{ marginTop: spacing.l }}>
          <TransactionList title="Dönem İşlemleri" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  backButton: {
    padding: spacing.xs,
  },
  backText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
  },
  container: {
    padding: spacing.l,
  },
  infoText: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: spacing.l,
    lineHeight: 20,
    textAlign: "center",
  },
  monthSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.surface,
    padding: spacing.m,
    borderRadius: radii.l,
    marginBottom: spacing.l,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  arrowButton: {
    padding: spacing.s,
  },
  arrowText: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
  },
  monthText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
});

export default AnalyticsScreen;
