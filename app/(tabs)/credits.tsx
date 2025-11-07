import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useCreditsStore } from '@/stores/creditsStore';
import { useCreditBalance, useCreditHistory } from '@/services/queries/useCredits';
import { theme } from '@/utils/theme';
import { CREDIT_PACKAGES } from '@/utils/constants';

export default function CreditsScreen() {
  const balance = useCreditsStore((state) => state.balance);

  // Fetch credit balance
  const { data: creditData } = useCreditBalance();

  // Fetch credit history
  const { data: historyData } = useCreditHistory(10, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Credits</Text>
          <Text style={styles.subtitle}>
            Purchase credits to unlock AI-powered readings
          </Text>
        </View>

        {/* Current Balance */}
        <LinearGradient
          colors={['#9B59B6', '#7D3C98']}
          style={styles.balanceCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Current Balance</Text>
            <Ionicons name="diamond" size={24} color="#fff" />
          </View>
          <Text style={styles.balanceAmount}>{balance}</Text>
          <Text style={styles.balanceSubtext}>
            Lifetime earned: {creditData?.lifetimeEarned || 0} • Spent:{' '}
            {creditData?.lifetimeSpent || 0}
          </Text>
        </LinearGradient>

        {/* Credit Packages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Purchase Credits</Text>

          {CREDIT_PACKAGES.map((pkg, index) => (
            <TouchableOpacity
              key={pkg.id}
              style={[
                styles.packageCard,
                pkg.badge && styles.packageCardHighlight,
              ]}
              activeOpacity={0.8}
            >
              {pkg.badge && (
                <View style={styles.badgeContainer}>
                  <Text style={styles.badgeText}>{pkg.badge}</Text>
                </View>
              )}

              <View style={styles.packageContent}>
                <View style={styles.packageLeft}>
                  <View style={styles.packageIcon}>
                    <Ionicons
                      name="diamond"
                      size={28}
                      color={theme.colors.secondary}
                    />
                  </View>
                  <View>
                    <Text style={styles.packageName}>{pkg.name}</Text>
                    <Text style={styles.packageCredits}>
                      {pkg.credits} credits
                      {pkg.bonusCredits ? ` + ${pkg.bonusCredits} bonus` : ''}
                    </Text>
                    {pkg.savings && (
                      <Text style={styles.packageSavings}>{pkg.savings}</Text>
                    )}
                  </View>
                </View>

                <View style={styles.packageRight}>
                  <Text style={styles.packagePrice}>${pkg.priceUsd}</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={theme.colors.textSecondary}
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>

          {!historyData?.transactions || historyData.transactions.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons
                name="receipt-outline"
                size={48}
                color={theme.colors.textTertiary}
              />
              <Text style={styles.emptyText}>No transactions yet</Text>
              <Text style={styles.emptySubtext}>
                Your credit history will appear here
              </Text>
            </View>
          ) : (
            historyData.transactions.map((transaction) => (
              <View key={transaction.id} style={styles.transactionCard}>
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.transactionIcon,
                      {
                        backgroundColor:
                          transaction.type === 'purchase'
                            ? theme.colors.success + '20'
                            : theme.colors.error + '20',
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        transaction.type === 'purchase'
                          ? 'add-circle'
                          : 'remove-circle'
                      }
                      size={20}
                      color={
                        transaction.type === 'purchase'
                          ? theme.colors.success
                          : theme.colors.error
                      }
                    />
                  </View>
                  <View>
                    <Text style={styles.transactionDescription}>
                      {transaction.description}
                    </Text>
                    <Text style={styles.transactionDate}>
                      {new Date(transaction.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.transactionAmount,
                    {
                      color:
                        transaction.type === 'purchase'
                          ? theme.colors.success
                          : theme.colors.error,
                    },
                  ]}
                >
                  {transaction.amount > 0 ? '+' : ''}
                  {transaction.amount}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl,
  },

  // Header
  header: {
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.xxxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
  },

  // Balance Card
  balanceCard: {
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    ...theme.shadows.md,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  balanceLabel: {
    fontSize: theme.fontSize.md,
    color: 'rgba(255,255,255,0.9)',
  },
  balanceAmount: {
    fontSize: theme.fontSize.xxxl * 1.2,
    fontWeight: theme.fontWeight.bold,
    color: '#fff',
    marginBottom: theme.spacing.xs,
  },
  balanceSubtext: {
    fontSize: theme.fontSize.sm,
    color: 'rgba(255,255,255,0.7)',
  },

  // Section
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },

  // Package Cards
  packageCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  packageCardHighlight: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },
  badgeContainer: {
    position: 'absolute',
    top: -8,
    left: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  badgeText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.bold,
    color: '#fff',
  },
  packageContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
  },
  packageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  packageIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.backgroundTertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  packageName: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: 2,
  },
  packageCredits: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  packageSavings: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.success,
    fontWeight: theme.fontWeight.medium,
    marginTop: 2,
  },
  packageRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  packagePrice: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.text,
  },

  // Transactions
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  transactionDescription: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    fontWeight: theme.fontWeight.medium,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: theme.fontSize.xs,
    color: theme.colors.textSecondary,
  },
  transactionAmount: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyText: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.md,
  },
  emptySubtext: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textTertiary,
    marginTop: theme.spacing.xs,
  },
});
