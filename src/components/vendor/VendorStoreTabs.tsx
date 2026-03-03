import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, borderRadius } from '../../theme/constants';

export type VendorStoreMainTab = 'medicines' | 'orders' | 'cancelled' | 'status';
export type VendorStoreStockTab = 'inStock' | 'outOfStock';

export type VendorStoreTabsProps = {
  mainTab: VendorStoreMainTab;
  onMainTabChange: (value: VendorStoreMainTab) => void;
  stockTab: VendorStoreStockTab;
  onStockTabChange: (value: VendorStoreStockTab) => void;
  onAddProduct?: () => void;
};

const MAIN_TABS: { key: VendorStoreMainTab; label: string }[] = [
  { key: 'medicines', label: 'Medicines' },
  { key: 'orders', label: 'Orders' },
  { key: 'cancelled', label: 'Cancelled' },
  { key: 'status', label: 'Order Status' },
];

export function VendorStoreTabs({
  mainTab,
  onMainTabChange,
  stockTab,
  onStockTabChange,
  onAddProduct,
}: VendorStoreTabsProps) {
  return (
    <View>
      <View style={styles.mainRow}>
        {MAIN_TABS.map(tab => {
          const active = tab.key === mainTab;
          return (
            <Pressable
              key={tab.key}
              onPress={() => onMainTabChange(tab.key)}
              style={({ pressed }) => [
                styles.mainPill,
                active && styles.mainPillActive,
                pressed && { opacity: 0.9 },
              ]}
            >
              <Text style={[styles.mainLabel, active && styles.mainLabelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.stockRow}>
        {(['inStock', 'outOfStock'] as VendorStoreStockTab[]).map(key => (
          <Pressable
            key={key}
            onPress={() => onStockTabChange(key)}
            style={({ pressed }) => [
              styles.stockTab,
              stockTab === key && styles.stockTabActive,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={[styles.stockLabel, stockTab === key && styles.stockLabelActive]}>
              {key === 'inStock' ? 'In Stock' : 'Out of Stock'}
            </Text>
          </Pressable>
        ))}
        <Pressable
          onPress={onAddProduct}
          style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.9 }]}
        >
          <Text style={styles.addLabel}>+ Add Product</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainRow: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceCard,
    borderRadius: borderRadius.full,
    padding: 3,
    marginBottom: spacing.sm,
  },
  mainPill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainPillActive: {
    backgroundColor: '#1A9460',
  },
  mainLabel: {
    fontSize: 13,
    color: '#555',
    fontWeight: '500',
  },
  mainLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E4EE',
  },
  stockTab: {
    paddingVertical: 8,
    marginRight: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -1,
  },
  stockTabActive: {
    borderBottomColor: colors.primary,
  },
  stockLabel: {
    fontSize: 13,
    color: '#70727F',
    fontWeight: '500',
  },
  stockLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  addBtn: {
    marginLeft: 'auto',
    paddingVertical: 8,
    paddingHorizontal: 4,
    marginBottom: 2,
  },
  addLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
});