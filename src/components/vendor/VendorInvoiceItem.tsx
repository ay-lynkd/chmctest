import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors, spacing, borderRadius } from '../../theme/constants';

export type VendorInvoiceItemProps = {
  name: string;
  doctorName: string;
  dateTime: string;
  amount: string;
  avatarUri?: string;
  gradientIndex?: number;
};

const GRADIENT_COLORS = [
  '#FFF2EB',
  '#F2EBFF',
  '#E9F9FF',
  '#FDF2FF',
  '#F4FFE9',
];

export function VendorInvoiceItem({
  name,
  doctorName,
  dateTime,
  amount,
  avatarUri,
  gradientIndex = 0,
}: VendorInvoiceItemProps) {
  const bgColor =
    GRADIENT_COLORS[gradientIndex % GRADIENT_COLORS.length] || GRADIENT_COLORS[0];

  return (
    <View style={[styles.row, { backgroundColor: bgColor }]}>
      <View style={styles.left}>
        <View style={styles.avatarWrap}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder} />
          )}
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.meta}>{doctorName}</Text>
          <Text style={styles.meta}>{dateTime}</Text>
        </View>
      </View>
      <Text style={styles.amount}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: spacing.sm,
    backgroundColor: colors.surface,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
  },
  textBlock: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  meta: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  amount: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginLeft: spacing.sm,
  },
});

