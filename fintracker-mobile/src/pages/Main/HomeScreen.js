import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { useAuthStore } from "../../store/useAuthStore";
import BalanceCard from "../../regions/dashboard/BalanceCard";
import TransactionList from "../../regions/transactions/TransactionList";
import UpdateBalanceModal from "../../regions/dashboard/UpdateBalanceModal";
import AddTransactionModal from "../../regions/transactions/AddTransactionModal";
import { colors, spacing } from "../../theme/theme";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { useTransactionStore } from "../../store/useTransactionStore";
import { getCycleDates, formatDateText } from "../../utils/dateUtils";

const HomeScreen = () => {
  const navigation = useNavigation();
  const { user, logout } = useAuthStore();
  const { fetchTransactions } = useTransactionStore();

  const [isBalanceModalVisible, setBalanceModalVisible] = useState(false);
  const [isAddModalVisible, setAddModalVisible] = useState(false); // YENİ STATE

  const billingCycleDay = user?.billingCycleDay || 1;
  const { startDate, endDate } = getCycleDates(billingCycleDay);
  const cycleTitle = `Bu Ayki Harcamalar (${formatDateText(startDate)} - ${formatDateText(endDate)})`;

  useFocusEffect(
    React.useCallback(() => {
      fetchTransactions(startDate.toISOString(), endDate.toISOString());
    }, [billingCycleDay])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          {/* İsim Kısmı (flex: 1 sayesinde butonları itmez, kendi küçülür) */}
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>Hoş Geldiniz,</Text>
            <Text
              style={styles.userName}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {user?.name || "Kullanıcı"}
            </Text>
          </View>

          {/* Butonlar Kısmı */}
          <View style={styles.headerButtons}>
            <TouchableOpacity
              onPress={() => navigation.navigate("Analytics")}
              style={[
                styles.actionBtn,
                { backgroundColor: colors.success + "20" },
              ]}
            >
              <Text style={[styles.actionText, { color: colors.success }]}>
                Analiz
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate("Settings")}
              style={[
                styles.actionBtn,
                { backgroundColor: colors.primary + "20" },
              ]}
            >
              <Text style={[styles.actionText, { color: colors.primary }]}>
                Ayarlar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={logout}
              style={[
                styles.actionBtn,
                { backgroundColor: colors.error + "20" },
              ]}
            >
              <Text style={[styles.actionText, { color: colors.error }]}>
                Çıkış
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <BalanceCard onEditPress={() => setBalanceModalVisible(true)} />
        <TransactionList title={cycleTitle} />

        {/* Uçan Ekle Butonu (Floating Action Button) */}
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.8}
          onPress={() => setAddModalVisible(true)}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>

        {/* Modallar */}
        <UpdateBalanceModal
          visible={isBalanceModalVisible}
          onClose={() => setBalanceModalVisible(false)}
        />
        <AddTransactionModal
          visible={isAddModalVisible}
          onClose={() => setAddModalVisible(false)}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.l,
    paddingTop: spacing.m,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.l,
  },
  userInfo: {
    flex: 1, // Yazı uzun olursa butonları ezmemesini sağlar
    marginRight: spacing.s,
  },
  greeting: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.text,
  },
  headerButtons: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginLeft: 6, // Butonlar arası boşluk
  },
  actionText: {
    fontWeight: "600",
    fontSize: 12,
  },
  logoutBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: colors.error + "20",
    borderRadius: 8,
  },
  logoutText: {
    color: colors.error,
    fontWeight: "600",
    fontSize: 12,
  },
  // Uçan Buton Stili
  fab: {
    position: "absolute",
    bottom: spacing.xl,
    right: spacing.l,
    backgroundColor: colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: colors.surface,
    fontWeight: "300",
    marginTop: -4, // Artı işaretini tam ortalamak için ufak hile
  },
});

export default HomeScreen;
