import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme/constants';

export type PriceDetailsSummaryProps = {
  itemCount: number;
  price: number;
  discount: number;
  tax: number;
  total: number;
  discountColor?: string;
};

function formatRupee(n: number) {
  return `₹${n.toLocaleString('en-IN')}`;
}

export function PriceDetailsSummary({
  itemCount,
  price,
  discount,
  tax,
  total,
  discountColor = colors.primary,
}: PriceDetailsSummaryProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Price Details</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Price ({itemCount} item)</Text>
        <Text style={styles.value}>{formatRupee(price)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Discount</Text>
        <Text style={[styles.discount, { color: discountColor }]}>- {formatRupee(discount)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Tax Included</Text>
        <Text style={styles.value}>{formatRupee(tax)}</Text>
      </View>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatRupee(total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: { fontSize: 14, color: colors.text },
  value: { fontSize: 14, color: colors.text },
  discount: { fontSize: 14 },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: { fontSize: 16, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 16, fontWeight: '700', color: colors.text },
});
