import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, cardShadow } from '../theme/constants';

export type AddressCardProps = {
  name: string;
  address: string;
  phone: string;
  onPress?: () => void;
};

export function AddressCard({ name, address, phone, onPress }: AddressCardProps) {
  const content = (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons name="home-outline" size={22} color={colors.textSecondary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.address}>{address}</Text>
        <Text style={styles.phone}>{phone}</Text>
      </View>
    </View>
  );

  if (onPress) {
    return <Pressable onPress={onPress} hitSlop={8}>{content}</Pressable>;
  }
  return content;
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...cardShadow,
  },
  iconWrap: {
    marginRight: spacing.md,
  },
  content: { flex: 1, minWidth: 0 },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  address: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 4,
  },
  phone: {
    fontSize: 13,
    color: colors.textSecondary,
  },
});
