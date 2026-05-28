import React, { useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useTransactionStore } from "../../store/useTransactionStore";
import TransactionCard from "../../components/ui/TransactionCard";
import { colors, spacing } from "../../theme/theme";

const TransactionList = ({ title = "Son İşlemler" }) => {
  const {
    transactions,
    fetchTransactions,
    isLoading,
    error,
    deleteTransaction,
  } = useTransactionStore();

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  if (isLoading && transactions.length === 0) {
    return (
      <ActivityIndicator
        size="large"
        color={colors.primary}
        style={{ marginTop: spacing.xl }}
      />
    );
  }

  if (error) {
    return <Text style={styles.errorText}>{error}</Text>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>{title}</Text>
        {transactions.length > 0 && (
          <Text style={styles.hintText}>Silmek için basılı tutun</Text>
        )}
      </View>

      {transactions.length === 0 ? (
        <Text style={styles.emptyText}>
          Henüz bir harcama veya gelir eklemediniz.
        </Text>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TransactionCard
              id={item.id} // Silme işlemi için ID gönderiyoruz
              title={item.title}
              amount={item.amount}
              type={item.type}
              date={item.date}
              categoryName={item.category?.name}
              onDelete={deleteTransaction} // Silme fonksiyonunu karta bağlıyoruz
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: spacing.xxl }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.m,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginRight: spacing.s,
  },
  hintText: {
    fontSize: 11,
    color: colors.textSecondary,
    fontStyle: "italic",
    flexShrink: 0,
  },
  errorText: {
    color: colors.error,
    textAlign: "center",
    marginTop: spacing.m,
  },
  emptyText: {
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: spacing.l,
  },
});

export default TransactionList;
