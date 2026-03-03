import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  TimeFilterSegments,
  VendorWalletTransactionItem,
} from '../../../components';
import type { TimeFilterOption } from '../../../components';
import { colors, spacing, borderRadius, cardShadow } from '../../../theme/constants';

const MOCK_TRANSACTIONS = [
  {
    id: '1',
    name: 'Consultation – Ranveer',
    subtitle: '30 Aug, 2025',
    date: 'Today, 10:30 am',
    amount: '+ ₹1,200.00',
    statusLabel: 'Received',
    avatarUri: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  {
    id: '2',
    name: 'Consultation – Keerthi',
    subtitle: '30 Aug, 2025',
    date: 'Today, 11:00 am',
    amount: '+ ₹1,000.00',
    statusLabel: 'Received',
    avatarUri: 'https://randomuser.me/api/portraits/women/32.jpg',
  },
  {
    id: '3',
    name: 'Consultation – Rakesh',
    subtitle: '29 Aug, 2025',
    date: 'Yesterday, 4:10 pm',
    amount: '+ ₹900.00',
    statusLabel: 'Received',
    avatarUri: 'https://randomuser.me/api/portraits/men/40.jpg',
  },
];

export function DoctorWalletScreen() {
  const [timeRange, setTimeRange] = useState<TimeFilterOption>('today');

  const transactions = useMemo(() => {
    return MOCK_TRANSACTIONS;
  }, [timeRange]);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Text style={styles.title}>Wallet</Text>
        </View>

        <View style={styles.balanceCard}>
          <View style={styles.balanceTopRow}>
            <View>
              <Text style={styles.balanceLabel}>Wallet Balance</Text>
              <Text style={styles.balanceValue}>₹49,000</Text>
            </View>
            <View style={styles.balanceIconCircle}>
              <Ionicons name="wallet" size={24} color="#FFFFFF" />
            </View>
          </View>
          <Text style={styles.balanceSub}>
            4.3% Up from yesterday
          </Text>
        </View>

        <TimeFilterSegments
          value={timeRange}
          onChange={setTimeRange}
        />

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          <Text style={styles.showAll}>Show all</Text>
        </View>

        <View style={styles.transactionsCard}>
          {transactions.map((tx, index) => (
            <VendorWalletTransactionItem
              key={tx.id}
              name={tx.name}
              subtitle={tx.subtitle}
              date={tx.date}
              amount={tx.amount}
              statusLabel={tx.statusLabel}
              avatarUri={tx.avatarUri}
              isLast={index === transactions.length - 1}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
  },
  balanceCard: {
    backgroundColor: '#0D1F4E',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  balanceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  balanceLabel: {
    fontSize: 13,
    color: '#E5E7EB',
    marginBottom: 4,
  },
  balanceValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  balanceSub: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  balanceIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1F2937',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  showAll: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.showAll,
  },
  transactionsCard: {
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.sm,
    ...cardShadow,
  },
});

