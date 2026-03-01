import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/constants';

export type DeliveryCardProps = {
  type: string;
  address: string;
  phone: string;
  onChange?: () => void;
};

export function DeliveryCard({ type, address, phone, onChange }: DeliveryCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Delivery to:</Text>
      <View style={styles.typeRow}>
        <Ionicons name="send" size={16} color={colors.primary} />
        <Text style={styles.type}>{type}</Text>
      </View>
      <Text style={styles.address}>{address}</Text>
      <Text style={styles.phone}>{phone}</Text>
      {onChange && (
        <Pressable onPress={onChange} hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
          <Text style={styles.change}>Change</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  heading: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  typeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  type: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  address: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
    lineHeight: 20,
  },
  phone: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  change: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
});
