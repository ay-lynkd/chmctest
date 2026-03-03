import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export type VendorTimeFilterOption = 'today' | 'weekly' | 'monthly' | 'yearly';

export type VendorTimeFilterProps = {
  value: VendorTimeFilterOption;
  onChange: (v: VendorTimeFilterOption) => void;
};

const OPTIONS: { key: VendorTimeFilterOption; label: string }[] = [
  { key: 'today',   label: 'Today' },
  { key: 'weekly',  label: 'Weekly' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly',  label: 'Yearly' },
];

export function VendorTimeFilter({ value, onChange }: VendorTimeFilterProps) {
  return (
    <View style={styles.row}>
      {OPTIONS.map(opt => {
        const active = opt.key === value;
        return (
          <TouchableOpacity
            key={opt.key}
            onPress={() => onChange(opt.key)}
            activeOpacity={0.8}
            style={[styles.pill, active ? styles.pillActive : styles.pillInactive]}
          >
            <Text style={[styles.label, active ? styles.labelActive : styles.labelInactive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  pill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillActive:   { backgroundColor: '#1A9460' },
  pillInactive: { backgroundColor: '#F2F3F5' },
  label: { fontSize: 14 },
  labelActive:   { color: '#FFFFFF', fontWeight: '700' },
  labelInactive: { color: '#1A1A2E', fontWeight: '400' },
});
