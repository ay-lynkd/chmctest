import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { colors, spacing, borderRadius } from '../../theme/constants';

export type VendorOrdersTab =
  | 'medicines'
  | 'orders'
  | 'pendingOrders'
  | 'pendingDelivers'
  | 'orderStatus';

export type VendorOrdersTabsProps = {
  value: VendorOrdersTab;
  onChange: (tab: VendorOrdersTab) => void;
};

const TABS: { key: VendorOrdersTab; label: string }[] = [
  { key: 'medicines',       label: 'Medicines' },
  { key: 'orders',          label: 'Orders' },
  { key: 'pendingOrders',   label: 'Pending Orders' },
  { key: 'pendingDelivers', label: 'Pending Delivers' },
  { key: 'orderStatus',     label: 'Order Status' },
];

export function VendorOrdersTabs({ value, onChange }: VendorOrdersTabsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {TABS.map((tab) => {
        const active = tab.key === value;
        return (
          <Pressable
            key={tab.key}
            onPress={() => onChange(tab.key)}
            style={({ pressed }) => [
              styles.pill,
              active && styles.pillActive,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: spacing.sm,
    paddingRight: spacing.sm,
    gap: 8,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginLeft: 0,
  },
  pillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  labelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

